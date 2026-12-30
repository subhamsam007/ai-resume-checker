const { GoogleGenAI, ApiError } = require("@google/genai");

const { z } = require("zod")

const ai = new GoogleGenAI({
    apiKey: process.env.GOOGLE_GENAI_API_KEY
})

// const ans = async ()=>{
// const response = await ai.models.generateContent({
//   model: 'gemini-3.5-flash-lite',
//   contents: 'about  in 100 words',
// });
// console.log(response.text)

// }




const interviewReportSchema = z.object({
    matchScore: z.number().min(0).max(100).describe("A score between 0 and 100 indicating how well the candidate's profile matches the job description"),
    technicalQuestions: z.array(z.object({
        question: z.string().describe("The technical question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).min(1).describe("Technical questions that can be asked in the interview along with their intention and how to answer them"),
    behavioralQuestions: z.array(z.object({
        question: z.string().describe("The technical question can be asked in the interview"),
        intention: z.string().describe("The intention of interviewer behind asking this question"),
        answer: z.string().describe("How to answer this question, what points to cover, what approach to take etc.")
    })).min(1).describe("Behavioral questions that can be asked in the interview along with their intention and how to answer them"),
    skillGaps: z.array(z.object({
        skill: z.string().describe("The skill which the candidate is lacking"),
        severity: z.enum([ "low", "medium", "high" ]).describe("The severity of this skill gap, i.e. how important is this skill for the job and how much it can impact the candidate's chances")
    })).min(1).describe("List of skill gaps in the candidate's profile along with their severity"),
    preparationPlan: z.array(z.object({
        day: z.number().describe("The day number in the preparation plan, starting from 1"),
        focus: z.string().describe("The main focus of this day in the preparation plan, e.g. data structures, system design, mock interviews etc."),
        tasks: z.array(z.string()).min(1).describe("List of tasks to be done on this day to follow the preparation plan, e.g. read a specific book or article, solve a set of problems, watch a video etc.")
    })).min(1).describe("A day-wise preparation plan for the candidate to follow in order to prepare for the interview effectively"),
})

async function generateInterviewReport({ resume, selfDescription, jobDescription }) {


    const prompt = `Generate a complete interview report using the candidate details below.
Return every field in the response schema. Do not omit fields or return empty arrays.
Provide a numeric matchScore from 0 to 100, useful technical and behavioral questions
with answer guidance, relevant skill gaps, and a practical day-by-day preparation plan.
technicalQuestions and behavioralQuestions must contain objects with question, intention,
and answer string fields, not plain strings. skillGaps must contain objects with skill
and severity fields. preparationPlan must contain objects with day, focus, and tasks fields.
Base the report on the supplied resume and job description; do not invent candidate experience.

Resume: ${resume}
Self Description: ${selfDescription}
Job Description: ${jobDescription}
`

    const models = [ "gemini-3.1-flash-lite", "gemini-3.8-flash" ]
    let response

    for (const [ index, model ] of models.entries()) {
        try {
            response = await ai.models.generateContent({
                model,
                contents: prompt,
                config: {
                    responseMimeType: "application/json",
                    responseJsonSchema: z.toJSONSchema(interviewReportSchema),
                }
            })
            break
        } catch (error) {
            if (!(error instanceof ApiError) || error.status !== 503 || index === models.length - 1) {
                throw error
            }

            console.warn(`Gemini model ${model} is unavailable (503); trying ${models[index + 1]}.`)
        }
    }

    return JSON.parse(response.text)


}


module.exports = { generateInterviewReport, interviewReportSchema };



