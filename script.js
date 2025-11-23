let copy = document.querySelector(".copy")
let passInp = document.querySelector("#pass")

const upperBox = document.querySelector("#upperBox");
const lowerBox = document.querySelector("#lowerBox");
const numBox = document.querySelector("#numBox");
const symbolBox = document.querySelector("#symbolBox");

const upperLabel = document.querySelector(".upper");
const lowerLabel = document.querySelector(".lower");
const numLabel = document.querySelector(".num");
const symbolLabel = document.querySelector(".symbol");

const generate = document.querySelector(".generate")

const length = document.querySelector(".inp1 .length")
const range = document.querySelector(".inp1 input")

const strenStatus = document.querySelector(".strength p")
const bars = document.querySelectorAll(".bar")

let generatePassword = {
    upper: false,
    lower: false,
    sym: false,
    num: false,
    status: null,
    lowerArr: Array.from({ length: 26 }, (_, i) => String.fromCharCode(97 + i)),
    upperArr: Array.from({ length: 26 }, (_, i) => String.fromCharCode(65 + i)),
    symArr: ['!', '@', '#', '$', '%', '^', '&', '*', '(', ')', '{', '}', '[', ']', ':', ';', '<', '>', '/', '?', '~', '+', '-', '='],
    pairs: [
        { box: upperBox, label: upperLabel },
        { box: lowerBox, label: lowerLabel },
        { box: numBox, label: numLabel },
        { box: symbolBox, label: symbolLabel }
    ],
    init: function () {
        copy.addEventListener("click", this.handleCopy)

        this.pairs.forEach(({ box, label }) => {

            box.addEventListener("click", this.activateBox.bind(generatePassword, box))

            label.addEventListener("click", this.activateBox.bind(generatePassword, box))
        })

        length.textContent = range.value;

        range.addEventListener("input", function () {
            length.textContent = range.value;
        })

        generate.addEventListener("click", this.genPass.bind(generatePassword))
    },
    handleCopy: function () {
        copy.children[0].classList = ""
        copy.children[0].classList.add('ri-clipboard-fill')
        setTimeout(() => {
            copy.children[0].classList.remove('ri-clipboard-fill')
            copy.children[0].classList.add('ri-file-copy-line')
        }, 1500)

        navigator.clipboard.writeText(passInp.value)
    },
    activateBox: function (box) {
        box.classList.toggle("active")
        if (box.dataset.key === "upper") this.upper = !(this.upper)
        if (box.dataset.key === "lower") this.lower = !(this.lower)
        if (box.dataset.key === "symbol") this.sym = !(this.sym)
        if (box.dataset.key === "num") this.num = !(this.num)
    },
    genPass: function () {
        let final = [];
        let n = Number(length.textContent);
        let counter = n;
        if (this.upper || this.lower || this.num || this.sym) {
            while (counter > 0) {
                if (this.upper) {
                    final.push(this.upperArr[Math.floor(Math.random() * 27)])
                    counter--;
                }

                if (this.lower && counter > 0) {
                    final.push(this.lowerArr[Math.floor(Math.random() * 27)])
                    counter--;
                }

                if (this.num && counter > 0) {
                    final.push(Math.floor(Math.random() * 10));
                    counter--;
                }

                if (this.sym && counter > 0) {
                    final.push(this.symArr[Math.floor(Math.random() * (this.symArr.length))])
                    counter--;
                }


            }
            passInp.value = final.join("")

            let stren = this.upper + this.lower + this.num + this.sym;

            if (n < 6 || stren < 2) this.status = "weak"
            else if (n >= 8 && stren >= 3) this.status = "strong"
            else this.status = "medium"

            this.updateStatus()
        }
    },
    updateStatus: function () {
        this.barUpdate(4, "transparent", "white")

        if (this.status === "weak") {
            strenStatus.textContent = "weak"
            this.barUpdate(1, "red", "red")
        } else if (this.status === "medium") {
            strenStatus.textContent = "medium"
            this.barUpdate(3, "orange", "orange")
        } else {
            strenStatus.textContent = "strong"
            this.barUpdate(4, "green", "green")
        }
    },
    barUpdate: function (range, color1, color2) {
        for (let i = 0; i < range; i++) {
            bars[i].style.backgroundColor = color1
            bars[i].style.borderColor = color2
        }
    }
}

generatePassword.init()