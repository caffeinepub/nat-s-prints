import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import type { Order, ProductInput } from '@/backend';

export function useCreateOrder() {
  const { actor } = useActor();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({
      productsInput,
      shippingAddress,
      totalAmount,
    }: {
      productsInput: ProductInput[];
      shippingAddress: string;
      totalAmount: bigint;
    }) => {
      if (!actor) throw new Error('Actor not available');
      return actor.createOrder(productsInput, shippingAddress, totalAmount);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['orders'] });
    },
  });
}

export function useGetOrder(id: bigint) {
  const { actor, isFetching } = useActor();

  return useQuery<Order>({
    queryKey: ['order', id.toString()],
    queryFn: async () => {
      if (!actor) throw new Error('Actor not available');
      return actor.getOrder(id);
    },
    enabled: !!actor && !isFetching,
  });
}
