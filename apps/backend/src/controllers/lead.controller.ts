import { LeadFilters } from "@shared/types";
import { NextFunction, Request, Response } from "express";
import { leadService } from "../services/lead.service";

export class LeadController {
  public getLeads = async (req: Request, res: Response, next: NextFunction) => {
    const filters: LeadFilters = {
      status: req.query.status as LeadFilters["status"],
      source: req.query.source as LeadFilters["source"],
    };
    try {
      const leads = await leadService.getLeads(filters);
      res.status(200).json(leads);
    } catch (err: unknown) {
      next(err);
    }
  };

  public createLead = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const lead = await leadService.createLead(req.body);
      res.status(201).json(lead);
    } catch (err) {
      next(err);
    }
  };

  public updateLead = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const { id } = req.params as { id: string };
      const { status } = req.body;
      const lead = await leadService.updateLead({ id, status });

      res.json(lead);
    } catch (err) {
      next(err);
    }
  };

  public deleteLead = async (
    req: Request,
    res: Response,
    next: NextFunction,
  ) => {
    try {
      const { id } = req.params as { id: string };
      await leadService.deleteLead(id);

      res.status(204).send();
    } catch (err) {
      next(err);
    }
  };
}

export const leadController = new LeadController();
