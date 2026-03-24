// Seleção de elementos
const generatePasswordButton = document.querySelector("#generate-password")
const generatePasswordElement = document.querySelector("#generated-password")

// Funções
const getLetterLowerCase = () => {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 97)
}

const getLetterUpperCase = () => {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 65)
}

const getNumber = () => {
    return Math.floor(Math.random() * 10)
}

const getSymbol = () => {
    const symbols = "(){}[]=<>!@%&*?/.>"
    return symbols[Math.floor(Math.random() * symbols.length)]
}

const generatePassword = () => {
    let password = ""
    const passwordLength = 8

    const generators = [
        getLetterLowerCase,
        getLetterUpperCase,
        getNumber,
        getSymbol
    ]

    for (let i = 0; i < passwordLength; i++) {
        const randomFunction =
            generators[Math.floor(Math.random() * generators.length)]
        password += randomFunction()
    }

    generatePasswordElement.style.display = "block"
    generatePasswordElement.querySelector("h4").innerText = password
}

// Evento
generatePasswordButton.addEventListener("click", generatePassword)
