import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useActor } from './useActor';
import { useIsCallerOwner } from './useIsCallerOwner';

export function useAddProduct() {
  const { actor } = useActor();
  const { data: isOwner } = useIsCallerOwner();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ name, description, price }: { name: string; description: string; price: bigint }) => {
      if (!actor) throw new Error('Actor not available');
      
      if (!isOwner) {
        throw new Error('You are not authorized to add products. Only the owner can perform this action.');
      }
      
      return actor.addProductAdmin(name, description, price);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

export function useUpdateProduct() {
  const { actor } = useActor();
  const { data: isOwner } = useIsCallerOwner();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async ({ id, name, description, price }: { id: bigint; name: string; description: string; price: bigint }) => {
      if (!actor) throw new Error('Actor not available');
      
      if (!isOwner) {
        throw new Error('You are not authorized to update products. Only the owner can perform this action.');
      }
      
      return actor.updateProductAdmin(id, name, description, price);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}

export function useDeleteProduct() {
  const { actor } = useActor();
  const { data: isOwner } = useIsCallerOwner();
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: async (id: bigint) => {
      if (!actor) throw new Error('Actor not available');
      
      if (!isOwner) {
        throw new Error('You are not authorized to delete products. Only the owner can perform this action.');
      }
      
      return actor.deleteProductAdmin(id);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['products'] });
    },
  });
}
