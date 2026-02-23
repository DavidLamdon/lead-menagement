import { createLead } from "@/services/leads.service";
import { CreateLeadDto } from "@shared/types";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";

export function useCreateLead() {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (data: CreateLeadDto) => {
      try {
        return await createLead(data);
      } catch (err) {
        const error = err as AxiosError<{ message?: string }>;

        const message =
          error.response?.data?.message ||
          error.message ||
          "Failed to create lead";

        throw new Error(message);
      }
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["leads"] });
    },
  });
}
