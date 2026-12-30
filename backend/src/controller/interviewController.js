// multer is a middleware for handling multipart/form-data, which is primarily used for uploading files.

const pdfParse = require("pdf-parse")
const { generateInterviewReport, interviewReportSchema } = require("../services/ai.service")
const interviewReportModel = require("../models/interviewReport.model")




/**
 * @description Controller to generate interview report based on user self description, resume and job description.
 */
async function generateInterViewReportController(req, res) {

    const { selfDescription, jobDescription, title } = req.body
    const jobTitle = typeof title === "string" ? title.trim() : ""
    const jobDescriptionText = typeof jobDescription === "string" ? jobDescription.trim() : ""

    if (!jobTitle) {
        return res.status(400).json({
            message: "Job title is required. Send it as a 'title' form-data field."
        })
    }

    if (!jobDescriptionText) {
        return res.status(400).json({
            message: "Job description is required. Send it as a 'jobDescription' form-data field."
        })
    }

    const resumeContent = await (new pdfParse.PDFParse(Uint8Array.from(req.file.buffer))).getText()

    const interViewReportByAi = await generateInterviewReport({
        userId: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription: jobDescriptionText
    })
    const validation = interviewReportSchema.safeParse(interViewReportByAi)
    if (!validation.success) {
        return res.status(502).json({
            message: "The AI provider returned an invalid interview report structure. Please try again."
        })
    }

    const report = validation.data
    const interviewReport = await interviewReportModel.create({
        user: req.user.id,
        resume: resumeContent.text,
        selfDescription,
        jobDescription: jobDescriptionText,
        ...report,
        title: jobTitle
    })

    res.status(201).json({
        message: "Interview report generated successfully.",
        interviewReport
    })

}







module.exports = {
    generateInterViewReportController
}
