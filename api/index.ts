import express, { type Request, Response, NextFunction } from "express";
import path from "path";
import { z } from "zod";
import { fromZodError } from "zod-validation-error";
import { storage } from "../server/storage";
import { insertContactSchema } from "../shared/schema";

const app = express();
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// Contact form submission
app.post("/api/contacts", async (req, res) => {
  try {
    const validatedData = insertContactSchema.parse(req.body);
    const contact = await storage.createContact(validatedData);
    
    res.status(201).json({ 
      message: "Kontaktförfrågan skickad framgångsrikt",
      contact: { id: contact.id }
    });
  } catch (error) {
    if (error instanceof z.ZodError) {
      const validationError = fromZodError(error);
      res.status(400).json({ 
        message: "Ogiltiga formulärdata",
        errors: validationError.details 
      });
    } else {
      console.error("Contact creation error:", error);
      res.status(500).json({ 
        message: "Ett internt fel uppstod. Försök igen senare." 
      });
    }
  }
});

// Get all contacts
app.get("/api/contacts", async (req, res) => {
  try {
    const contacts = await storage.getAllContacts();
    res.json(contacts);
  } catch (error) {
    console.error("Get contacts error:", error);
    res.status(500).json({ 
      message: "Kunde inte hämta kontakter" 
    });
  }
});

// Error handling
app.use((err: any, _req: Request, res: Response, _next: NextFunction) => {
  const status = err.status || err.statusCode || 500;
  const message = err.message || "Internal Server Error";
  res.status(status).json({ message });
});

// Serve static files from the React build
app.use(express.static(path.join(__dirname, "../dist/public")));

// Serve React app for all non-API routes
app.get("*", (_req, res) => {
  res.sendFile(path.join(__dirname, "../dist/public/index.html"));
});

// Export the app for Vercel serverless
export default app;