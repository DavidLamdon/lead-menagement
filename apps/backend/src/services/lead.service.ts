import { Lead, LeadFilters, LeadUpdate } from "@shared/types";
import { db } from "../db";
import { LeadRow } from "../libs/types/leadService.types";
import { mapPostgresError } from "../utils/errorMapper";

export class LeadService {
  public async getLeads(filters: LeadFilters = {}): Promise<Lead[]> {
    const conditions: string[] = [];
    const values: string[] = [];

    if (filters.status) {
      values.push(filters.status);
      conditions.push(`status = $${values.length}`);
    }

    if (filters.source) {
      values.push(filters.source);
      conditions.push(`source = $${values.length}`);
    }

    const where = conditions.length ? `WHERE ${conditions.join(" AND ")}` : "";
    try {
      const result = await db.query<LeadRow>(
        `SELECT id, first_name, last_name, email, phone, source, status, created_at
     FROM leads
     ${where}
     ORDER BY created_at DESC`,
        values,
      );

      return result.rows.map((r) => ({
        id: r.id,
        firstName: r.first_name,
        lastName: r.last_name,
        email: r.email,
        phone: r.phone,
        source: r.source,
        status: r.status,
        createdAt: r.created_at.toISOString(),
      }));
    } catch (err) {
      throw mapPostgresError(err);
    }
  }

  public async createLead(data: Lead): Promise<Lead> {
    try {
      const result = await db.query(
        `
    INSERT INTO leads 
    (first_name, last_name, email, phone, source, status)
    VALUES ($1, $2, $3, $4, $5, $6)
    RETURNING *
    `,
        [
          data.firstName,
          data.lastName,
          data.email,
          data.phone,
          data.source,
          data.status || "new",
        ],
      );
      return {
        id: result.rows[0].id,
        firstName: result.rows[0].first_name,
        lastName: result.rows[0].last_name,
        email: result.rows[0].email,
        phone: result.rows[0].phone,
        source: result.rows[0].source,
        status: result.rows[0].status,
        createdAt: result.rows[0].created_at.toISOString(),
      };
    } catch (err) {
      throw mapPostgresError(err);
    }
  }

  public async updateLead(data: LeadUpdate): Promise<Lead> {
    try {
      const result = await db.query(
        `
    UPDATE leads
    SET status = $1
    WHERE id = $2
    RETURNING *
    `,
        [data.status, data.id],
      );

      return {
        id: result.rows[0].id,
        firstName: result.rows[0].first_name,
        lastName: result.rows[0].last_name,
        email: result.rows[0].email,
        phone: result.rows[0].phone,
        source: result.rows[0].source,
        status: result.rows[0].status,
        createdAt: result.rows[0].created_at.toISOString(),
      };
    } catch (err) {
      throw mapPostgresError(err);
    }
  }

  public async deleteLead(id: string) {
    try {
      await db.query(`DELETE FROM leads WHERE id = $1`, [id]);
    } catch (err) {
      throw mapPostgresError(err);
    }
  }
}

export const leadService = new LeadService();
