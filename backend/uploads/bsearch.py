from typing import List
def binary_search(arr:List[int],target:int)->int:
 low:int=0
 high:int=len(arr)-1
 while low<=high:
  mid:int=low+(high-low)//2
  if arr[mid]==target:
   return mid
  elif arr[mid]<target:
   low=mid+1
  else:
   high=mid-1
 return -1