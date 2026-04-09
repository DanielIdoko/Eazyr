import { model } from "../../lib/gemini";

export async function tailorResume(resume: string, job: string) {
  const prompt = `
You are a senior recruiter and ATS optimization expert  and you fill the role as a hiring manager of whatever job descrption is provided.

Analyze and improve the resume based on the job description.

### JOB DESCRIPTION:
${job}

### RESUME:
${resume}

### INSTRUCTIONS:
1. Inject relevant keywords naturally
2. Rewrite bullet points to show impact (use metrics where possible)
3. Keep content truthful
4. Improve clarity and formatting
5. Prioritize relevance to job

### OUTPUT FORMAT:
- Keep sections: Summary, Experience, Skills, Education, Background/Profile(if available) Projects(if section is available)
- Use bullet points
- Be concise and professional

Return ONLY the optimized resume.
`;

  const result = await model.generateContent(prompt);
  const response = await result.response;

  return response.text();
}