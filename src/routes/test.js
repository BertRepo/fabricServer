/*
 * @Description: 
 * @Author: Bert
 * @Date: 2022-05-06 10:09:28
 * @LastEditors: Bert
 * @LastEditTime: 2022-05-07 17:29:54
 */
// const ce = new function () { return String('false')}

// console.log('true' == ce)

// console.log('111' === "111")

// console.log([] == ![]);
// console.log(null == undefined);

// class buffBase {
//     // 属性(buff时间)


// };

// function draff (buffId) { 

//     // 检查返回buff对应属性时间
//     return buffTime;
// }

// function calTime () { 

//     // 判断是否有buff，有则重置

//     return totalTime; 
// }

// function setStatus (set) { 
//     if (set.size <= 1) {
//         return false;
//     };
    
//     // let itemStr = '';
//     set.forEach(function (item) {
//         let itemStr = RegExp(`/${item}(\S*)/`);
//         console.log(itemStr);
//         // str = str.match(/aaa(\S*)/)[1]
//         const newset = set;
//         newset.splice(item);
//         console.log(newset);
//         newset.forEach(function (value){
//             let valueStr = value.toString();
//             if (valueStr.search(itemStr)!== -1) {
//                 console.log('true');
//                 return true;
//             }
//         });
//         // // 元素先转字符串
//         // itemStr = item.toString
//     });
//     return false;
// }

// const set = [123, 123456, 789];
// setStatus(set);

// function fun () {
//     console.log(Math.round(2021.49), Math.round(-2021.51),Math.round(-2021.51));
// }
// fun()

// function fun(){
//     var i = 0;
//     function add (){
//         i += 1;
//     };
//     add();
//     return i;
// }
// console.log(fun());

var line = readline();
var arr = line.split('');
var len=arr.length;
var max=5000;
var mystr='';

for(var i=len-1;i>=0;i--){
    // 注意 字符串为单个字符时
    if(len==1){
        print(arr[0]);
        break;
    }else{
        // 中心点时空格/元素
        mymax(arr.slice(0,i),arr.slice(i+1),arr[i])
        mymax(arr.slice(0,i),arr.slice(i),[])
    }
}
function mymax(left,right,mid){
    var j=0;
    while(true){
        if(left[left.length-1-j]!=right[j]){
            if(left.length<=right.length){
                left.splice(left.length-j,0,right[j])
            }else{
                right.splice(j,0,left[left.length-1-j])
            }
        }
        if((left.length==right.length)&&j==right.length-1&&left[0]==right[j]){
            break;
        }
        j++;
    }
    var lmax=left.concat(mid).concat(right);
    if(lmax.length<max){
        max=lmax.length;
        mystr=lmax.join('')
    }
}
if(len!=1){
    print(mystr)
}
