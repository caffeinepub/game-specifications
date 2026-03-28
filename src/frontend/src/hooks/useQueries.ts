import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import type { Game, Specs, Tier } from "../backend.d";
import { Variant_A_AA_AAA } from "../backend.d";
import { useActor } from "./useActor";

export type { Game, Specs, Tier };
export { Variant_A_AA_AAA };

export function useGetAllGames() {
  const { actor, isFetching } = useActor();
  return useQuery<Game[]>({
    queryKey: ["games"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllGames();
    },
    enabled: !!actor && !isFetching,
  });
}

export function useSearchGames(query: string) {
  const { actor, isFetching } = useActor();
  return useQuery<Game[]>({
    queryKey: ["games", "search", query],
    queryFn: async () => {
      if (!actor || !query.trim()) return [];
      return actor.searchGames(query);
    },
    enabled: !!actor && !isFetching && query.trim().length > 0,
  });
}

export function useCheckCompatibility(
  ram: bigint,
  storage: bigint,
  enabled: boolean,
) {
  const { actor, isFetching } = useActor();
  return useQuery<Array<[Game, Tier | null]>>({
    queryKey: ["compatibility", ram.toString(), storage.toString()],
    queryFn: async () => {
      if (!actor) return [];
      return actor.checkCompatibility(ram, storage);
    },
    enabled: !!actor && !isFetching && enabled,
  });
}

export function useAddGame() {
  const { actor } = useActor();
  const queryClient = useQueryClient();
  return useMutation({
    mutationFn: async (params: {
      name: string;
      category: Variant_A_AA_AAA;
      low: Specs;
      medium: Specs;
      high: Specs;
    }) => {
      if (!actor) throw new Error("No actor");
      return actor.addGame(
        params.name,
        params.category,
        params.low,
        params.medium,
        params.high,
      );
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["games"] });
    },
  });
}
