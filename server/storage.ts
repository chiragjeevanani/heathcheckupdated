import { type SymptomEntry, type InsertSymptomEntry } from "@shared/schema";
import { randomUUID } from "crypto";

// modify the interface with any CRUD methods
// you might need

export interface IStorage {
  getSymptomEntry(id: string): Promise<SymptomEntry | undefined>;
  createSymptomEntry(entry: InsertSymptomEntry): Promise<SymptomEntry>;
  getSymptomEntriesByUserId(userId?: string): Promise<SymptomEntry[]>;
}

export class MemStorage implements IStorage {
  private symptomEntries: Map<string, SymptomEntry>;

  constructor() {
    this.symptomEntries = new Map();
  }

  async getSymptomEntry(id: string): Promise<SymptomEntry | undefined> {
    return this.symptomEntries.get(id);
  }

  async getSymptomEntriesByUserId(userId?: string): Promise<SymptomEntry[]> {
    // For now, return all entries since we don't have user authentication
    return Array.from(this.symptomEntries.values())
      .sort((a, b) => new Date(b.createdAt!).getTime() - new Date(a.createdAt!).getTime());
  }

  async createSymptomEntry(insertEntry: InsertSymptomEntry): Promise<SymptomEntry> {
    const id = randomUUID();
    const entry: SymptomEntry = { 
      ...insertEntry, 
      id, 
      createdAt: new Date(),
      analysis: null,
      additionalSymptoms: insertEntry.additionalSymptoms || null
    };
    this.symptomEntries.set(id, entry);
    return entry;
  }
}

export const storage = new MemStorage();
