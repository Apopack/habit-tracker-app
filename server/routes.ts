import type { Express, Request, Response } from "express";
import { createServer, type Server } from "http";
import {
  sampleFlight, restaurants, stores, wellnessServices, entertainment,
  journeyTemplates, notifications, securityCheckpoints, mapPoints, sampleBookings,
} from "@shared/mockData";

export async function registerRoutes(app: Express): Promise<Server> {
  // Flight info
  app.get("/api/flight", (_req: Request, res: Response) => {
    res.json(sampleFlight);
  });

  // Security checkpoints
  app.get("/api/security", (_req: Request, res: Response) => {
    res.json(securityCheckpoints);
  });

  // Restaurants
  app.get("/api/restaurants", (req: Request, res: Response) => {
    let filtered = [...restaurants];
    const { cuisine, tag, priceLevel, isLocal } = req.query;
    if (cuisine) filtered = filtered.filter(r => r.cuisine.toLowerCase().includes((cuisine as string).toLowerCase()));
    if (tag) filtered = filtered.filter(r => r.tags.some(t => t.toLowerCase().includes((tag as string).toLowerCase())));
    if (priceLevel) filtered = filtered.filter(r => r.priceLevel <= Number(priceLevel));
    if (isLocal === "true") filtered = filtered.filter(r => r.isLocal);
    res.json(filtered);
  });

  app.get("/api/restaurants/:id", (req: Request, res: Response) => {
    const restaurant = restaurants.find(r => r.id === req.params.id);
    if (!restaurant) return res.status(404).json({ message: "Not found" });
    res.json(restaurant);
  });

  // Stores
  app.get("/api/stores", (req: Request, res: Response) => {
    let filtered = [...stores];
    const { category, isLocal } = req.query;
    if (category) filtered = filtered.filter(s => s.category.toLowerCase().includes((category as string).toLowerCase()));
    if (isLocal === "true") filtered = filtered.filter(s => s.isLocal);
    res.json(filtered);
  });

  app.get("/api/stores/:id", (req: Request, res: Response) => {
    const store = stores.find(s => s.id === req.params.id);
    if (!store) return res.status(404).json({ message: "Not found" });
    res.json(store);
  });

  // Wellness
  app.get("/api/wellness", (_req: Request, res: Response) => {
    res.json(wellnessServices);
  });

  app.get("/api/wellness/:id", (req: Request, res: Response) => {
    const service = wellnessServices.find(w => w.id === req.params.id);
    if (!service) return res.status(404).json({ message: "Not found" });
    res.json(service);
  });

  // Entertainment
  app.get("/api/entertainment", (_req: Request, res: Response) => {
    res.json(entertainment);
  });

  // Journey templates
  app.get("/api/journeys", (_req: Request, res: Response) => {
    res.json(journeyTemplates);
  });

  // Notifications
  app.get("/api/notifications", (_req: Request, res: Response) => {
    res.json(notifications);
  });

  // Map data
  app.get("/api/map", (_req: Request, res: Response) => {
    res.json(mapPoints);
  });

  // Bookings
  app.get("/api/bookings", (_req: Request, res: Response) => {
    res.json(sampleBookings);
  });

  app.post("/api/bookings", (req: Request, res: Response) => {
    const { type, itemName, time, location } = req.body;
    const newBooking = {
      id: `b-${Date.now()}`,
      type,
      itemName,
      time,
      status: "confirmed" as const,
      location,
    };
    sampleBookings.push(newBooking);
    res.status(201).json(newBooking);
  });

  const httpServer = createServer(app);
  return httpServer;
}
