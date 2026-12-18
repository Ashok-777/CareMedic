import { useQuery } from '@tanstack/react-query';
import { getRecords } from '@/lib/api';
export function useRecords(table: string | undefined, enabled = true) {
 return useQuery({ queryKey:['records',table], queryFn:()=>getRecords(table!), enabled:!!table && enabled, refetchInterval:15000, retry:1 });
}
