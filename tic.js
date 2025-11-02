let boxes = document.querySelectorAll(".tac");
let msgcontainer = document.querySelector(".msg-container")
let msg = document.querySelector("#msg")

let turnO = true;
const winpatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8],
];

boxes.forEach((box) => {

    box.addEventListener("click", () => {
        console.log("click");
        if (turnO) {
            box.innerHTML = "O"
            box.style.color = "green"
            box.style.backgroundColor = "darkred"
            turnO = false;

        }
        else {
            box.innerHTML = "x"
            box.style.color = "red"
            box.style.backgroundColor = "darkgreen"
            turnO = true;


        }
        box.disabled = true;
        checkwinner();

    })
});

const disabled = () => {
    for (let box of boxes) {
        box.disabled = true;
    }
};



const showwinner = (winner) => {
    msg.innerHTML = `congrats winner ${winner}`;
    msgcontainer.classList.remove("hide");
    disabled();
};

const checkwinner = () => {

    for (let pattern of winpatterns) {
        let pos1val = boxes[pattern[0]].innerHTML;
        let pos2val = boxes[pattern[1]].innerHTML;
        let pos3val = boxes[pattern[2]].innerHTML;

        if (pos1val != "" && pos2val != "" && pos3val != "") {
            if (pos1val === pos2val && pos2val === pos3val) {
                console.log("winner", pos1val);
                showwinner(pos1val);



            }


        }

    }

};

