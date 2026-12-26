export function merge(collection_1:number[], collection_2:number[], collection_3:number[]): number[] {
    let res:number[] = [];
    let len1 = collection_1.length, len2 = collection_2.length, len3 = collection_3.length;
    let idx1 = 0, idx2 = 0, idx3 = len3 - 1;

    while(idx1 < len1 || idx2 < len2 || idx3 >= 0) {
        let val1 = (idx1 < len1 ? collection_1[idx1] : Infinity);
        let val2 = (idx2 < len2 ? collection_2[idx2] : Infinity);
        let val3 = (idx3 >= 0 ? collection_3[idx3] : Infinity);
      
        if(val1 <= val2 && val1 <= val3) {
            res.push(val1)
            idx1++;
        } else if(val2 <= val1 && val2 <= val3) {
            res.push(val2);
            idx2++;
        } else {
            res.push(val3);
            idx3--;
        }
    }

    return res;
}