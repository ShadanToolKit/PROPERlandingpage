const in1 = document.querySelector(".one");
const in2 = document.querySelector(".two");
const in3 = document.querySelector(".three");
const input = document.querySelector(".input2");
const button = document.querySelector(".button");
const form = document.querySelector(".form");

button.addEventListener("click", (e) => {
    e.preventDefault();

    const name = in1.value;
    const email = in2.value;
    const contact = in3.value;
    const about = input.value;

    const subject = "New Contact Form Submission";

    const theBody = `Name : ${name}
    Email : ${email}
    Contact : ${contact}
    About Me : ${about}` ;

    const mail = `mailto:shadan9010@gmail.com?` + `subject=${encodeURIComponent(subject)}` + `body=${encodeURIComponent(theBody)}`;

    window.location.href = mail;

    in1.value = "";
    in2.value = "";
    in3.value = "";
    input.value = "";
})