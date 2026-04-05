//封装一个函数：获取一个结果：早上|中午|晚上
export const getTime = () => {
  let message = "";
  //内置构造函数date
  let hours: number = new Date().getHours();
  if (hours < 9) {
    message = "早上";
  } else if (hours <= 14) {
    message = "上午";
  } else if (hours <= 18) {
    message = "下午";
  } else {
    message = "晚上";
  }
  return message;
};
