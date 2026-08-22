function sumAll(arr){
  let min=0
  let max=0
  if (arr[0]>arr[1]){
    max=arr[0]
    min=arr[1]
  } else {
    max=arr[1]
    min=arr[0]
  }
  let result=0
  for (let i=min;i<=max;i++){
    result+=min
    min+=1
  } return result
}
console.log(sumAll([1, 4]))