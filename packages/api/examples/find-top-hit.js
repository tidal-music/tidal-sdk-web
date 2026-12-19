export function findTopHit(included, hit) {
  return included?.find(item => item.type === hit.type && item.id === hit.id);
}
