import { useCallback, useEffect, useState } from "react";
import { deleteBlock, fetchBlocks } from "@/domains/admin/api";
import type { Block } from "@/domains/admin/types";

export function useBlocks() {
  const [blocks, setBlocks] = useState<Block[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const reload = useCallback(async () => {
    setError(null);
    try {
      setBlocks(await fetchBlocks());
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Nie udało się wczytać blokad.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void reload();
  }, [reload]);

  /** Resolves to an error message, or null when the block was removed. */
  async function remove(id: string): Promise<string | null> {
    try {
      await deleteBlock(id);
      setBlocks((current) => current.filter((block) => block.id !== id));
      return null;
    } catch (err) {
      return err instanceof Error
        ? err.message
        : "Nie udało się odblokować terminu.";
    }
  }

  /**
   * Removes several blocks (a run of days), a few at a time. Resolves to an
   * error message, or null when all were removed. Stops after the first batch
   * that contains a failure.
   */
  async function removeMany(ids: string[]): Promise<string | null> {
    const BATCH = 6;
    let removed = 0;
    for (let i = 0; i < ids.length; i += BATCH) {
      const batch = ids.slice(i, i + BATCH);
      const results = await Promise.all(batch.map((id) => remove(id)));
      removed += results.filter((message) => message === null).length;
      const failure = results.find((message) => message !== null);
      if (failure) {
        return `Odblokowano ${removed} z ${ids.length}. ${failure}`;
      }
    }
    return null;
  }

  return { blocks, loading, error, reload, remove, removeMany };
}
