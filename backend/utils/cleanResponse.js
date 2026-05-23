// Utility function to clean Gemini responses // Removes markdown wrappers like ```json 

export const cleanResponse = ( text ) => { 
    return text 
    .replace(/```json/g, "") 
    .replace(/```/g, "") 
    .trim(); };