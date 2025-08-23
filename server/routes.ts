import type { Express } from "express";
import { createServer, type Server } from "http";
import { z } from "zod";
import { fromZodError } from "zod-validation-error";
import { storage } from "./storage";
import { insertContactSchema } from "@shared/schema";

export async function registerRoutes(app: Express): Promise<Server> {
  // Contact form submission
  app.post("/api/contacts", async (req, res) => {
    try {
      // Validate request body
      const validatedData = insertContactSchema.parse(req.body);
      
      // Create contact entry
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

  // Get all contacts (for admin purposes)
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

  const httpServer = createServer(app);
  return httpServer;
}
