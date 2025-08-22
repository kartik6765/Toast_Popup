const showToastBtn = document.querySelector(".show_toast");
const horizonatalPost = document.querySelector("#hr-position");
const verticalPost = document.querySelector("#vr-position");
const toastMsg = document.querySelector("#toast_msg");
const toastContainer = document.querySelector(".toast-container");
const toastType = document.querySelector("#toast_type");
const duration=document.querySelector('#duration');

showToastBtn.addEventListener("click", () => {

const newToast=document.createElement('div');
newToast.classList.add('test');
newToast.classList.add(toastType.value);

newToast.innerText=`${toastMsg.value}`
toastContainer.append(newToast);

const clsoeIcon=document.createElement('span');
clsoeIcon.innerText=' ×';
newToast.append(clsoeIcon);

clsoeIcon.addEventListener('click',() => {
    newToast.remove();
})

  const time = duration.value ? parseInt(duration.value) * 100 : 3000;
      setTimeout(() => {
        newToast.remove();
      }, time);
  if (horizonatalPost.value === "right") {
    toastContainer.classList.add("right");
  } else {
    toastContainer.classList.remove("right");
  }
  if (verticalPost.value === "bottom") {
    toastContainer.classList.add("bottom");
  } else {
    toastContainer.classList.remove("bottom");
  }
  if(toastType.value==='success'){
    toastContainer.classList.add
  }
});
