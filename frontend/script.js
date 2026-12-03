/* =========================================================
   SUPPORTIQ FRONTEND
   UI → n8n → Flowise → n8n → UI
   ========================================================= */


/* =========================================================
   WEBHOOK CONFIGURATION
   =========================================================

   CURRENTLY:
   We are testing locally with the n8n TEST webhook.

   Before real deployment:
   change this to the n8n PRODUCTION webhook:

   http://localhost:5678/webhook/supportiq

   or your real hosted n8n URL.
   ========================================================= */

const WEBHOOK_URL =
    "http://localhost:5678/webhook-test/supportiq";


/* =========================================================
   DOM ELEMENTS
   ========================================================= */

const issueDescription =
    document.getElementById("issueDescription");

const environment =
    document.getElementById("environment");

const serviceName =
    document.getElementById("serviceName");

const technicalArea =
    document.getElementById("technicalArea");

const charCount =
    document.getElementById("charCount");

const submitBtn =
    document.getElementById("submitBtn");

const newRequestBtn =
    document.getElementById("newRequestBtn");


/* Result states */

const emptyState =
    document.getElementById("emptyState");

const loadingState =
    document.getElementById("loadingState");

const resultState =
    document.getElementById("resultState");

const errorState =
    document.getElementById("errorState");


/* Result content */

const aiAnswer =
    document.getElementById("aiAnswer");

const userQuestion =
    document.getElementById("userQuestion");

const escalationBadge =
    document.getElementById("escalationBadge");

const escalationReason =
    document.getElementById("escalationReason");

const requestContext =
    document.getElementById("requestContext");

const errorMessage =
    document.getElementById("errorMessage");


/* Example buttons */

const exampleButtons =
    document.querySelectorAll(".example-chip");


/* =========================================================
   CHARACTER COUNTER
   ========================================================= */

issueDescription.addEventListener(
    "input",
    () => {

        const length =
            issueDescription.value.length;

        charCount.textContent =
            `${length} / 1000`;

    }
);


/* =========================================================
   EXAMPLE REQUESTS
   ========================================================= */

exampleButtons.forEach(
    (button) => {

        button.addEventListener(
            "click",
            () => {

                const example =
                    button.dataset.example;

                issueDescription.value =
                    example;

                /*
                    We deliberately do NOT automatically
                    change the technical area.

                    The user can leave it as:
                    "Not sure — let SupportIQ assess it."
                */

                issueDescription.dispatchEvent(
                    new Event("input")
                );

                issueDescription.focus();

            }
        );

    }
);


/* =========================================================
   UI STATE MANAGEMENT
   ========================================================= */

function showOnly(element) {

    [
        emptyState,
        loadingState,
        resultState,
        errorState
    ].forEach(
        (state) => {

            state.classList.add(
                "hidden"
            );

        }
    );

    element.classList.remove(
        "hidden"
    );
}


/* =========================================================
   BUTTON LOADING STATE
   ========================================================= */

function setLoading(isLoading) {

    submitBtn.disabled =
        isLoading;

    const buttonText =
        submitBtn.querySelector(
            ".button-text"
        );

    const buttonLoader =
        submitBtn.querySelector(
            ".button-loader"
        );

    const buttonArrow =
        submitBtn.querySelector(
            ".button-arrow"
        );


    if (isLoading) {

        buttonText.style.display =
            "none";

        buttonArrow.style.display =
            "none";

        buttonLoader.style.display =
            "block";

    } else {

        buttonText.style.display =
            "inline";

        buttonArrow.style.display =
            "inline";

        buttonLoader.style.display =
            "none";

    }

}


/* =========================================================
   ESCAPE HTML
   =========================================================

   We use textContent for the actual AI response,
   so HTML/script injection isn't interpreted.
   This helper is only used for small UI tags.
   ========================================================= */

function escapeHtml(value) {

    return String(value)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");

}


/* =========================================================
   NORMALIZE N8N RESPONSE
   ========================================================= */

function normalizeResponse(rawData) {

    /*
        Depending on how the n8n workflow responds,
        we may receive:

        object
        array containing one object
        or an object containing data.
    */

    let data =
        Array.isArray(rawData)
            ? rawData[0]
            : rawData;


    if (
        data &&
        Array.isArray(data.data)
    ) {

        data =
            data.data[0] || data;

    }


    if (!data) {

        return {};

    }


    return data;

}


/* =========================================================
   CLEAN AI TEXT
   ========================================================= */

function cleanAnswer(value) {

    if (value === null ||
        value === undefined) {

        return "No troubleshooting guidance was returned.";

    }


    let answer =
        String(value);


    /*
        Flowise/n8n responses can contain
        escaped newlines such as "\\n".
    */

    answer =
        answer.replace(
            /\\n/g,
            "\n"
        );


    /*
        Remove simple markdown emphasis markers
        so the answer looks cleaner in the UI.
    */

    answer =
        answer.replace(
            /\*\*/g,
            ""
        );


    /*
        Clean excessive blank lines.
    */

    answer =
        answer.replace(
            /\n{3,}/g,
            "\n\n"
        );


    return answer.trim();

}


/* =========================================================
   BUILD REQUEST CONTEXT
   ========================================================= */

function renderRequestContext() {

    requestContext.innerHTML = "";


    const contextValues = [
        {
            label: "Environment",
            value: environment.value
        },
        {
            label: "Technical area",
            value: technicalArea.value
        }
    ];


    if (serviceName.value.trim()) {

        contextValues.push({
            label: "Service",
            value: serviceName.value.trim()
        });

    }


    contextValues.forEach(
        (item) => {

            const tag =
                document.createElement(
                    "span"
                );

            tag.className =
                "context-tag";

            tag.textContent =
                `${item.label}: ${item.value}`;

            requestContext.appendChild(
                tag
            );

        }
    );

}


/* =========================================================
   ESCALATION UI
   ========================================================= */

function renderEscalationStatus(status) {

    const normalizedStatus =
        String(
            status || "No Escalation"
        );


    const decisionCard =
        document.getElementById(
            "decisionCard"
        );

    const warning =
        document.getElementById(
            "escalationWarning"
        );


    escalationBadge.textContent =
        normalizedStatus;


    escalationBadge.classList.remove(
        "escalated"
    );

    decisionCard.classList.remove(
        "is-escalated"
    );

    warning.classList.add(
        "hidden"
    );


    if (
        normalizedStatus
            .toLowerCase()
            .includes("escalate")
    ) {

        /*
            Critical / escalation state
        */

        escalationBadge.classList.add(
            "escalated"
        );

        decisionCard.classList.add(
            "is-escalated"
        );

        warning.classList.remove(
            "hidden"
        );


        escalationReason.textContent =
            "The request has been marked for IT support review. " +
            "An authorized support engineer should validate the " +
            "recommended investigation before taking action.";

    } else {

        /*
            Normal state
        */

        escalationReason.textContent =
            "Standard troubleshooting guidance is available. " +
            "Escalation is not currently recommended by the workflow.";

    }

}

/* =========================================================
   DISPLAY RESULT
   ========================================================= */

function displayResponse(rawData) {

    const data =
        normalizeResponse(rawData);


    /*
        Support multiple possible field names
        from our n8n / Flowise workflow.
    */

    const answer =
        data.answer ||
        data.aiAnswer ||
        data.text ||
        "No troubleshooting guidance was returned.";


    const question =
        data.question ||
        data.userQuestion ||
        issueDescription.value.trim();


    const escalation =
        data.escalationStatus ||
        "No Escalation";


    /*
        Put values into UI.
    */

    aiAnswer.textContent =
        cleanAnswer(answer);

    userQuestion.textContent =
        question;

    renderRequestContext();

    renderEscalationStatus(
        escalation
    );


    showOnly(
        resultState
    );

}


/* =========================================================
   ERROR DISPLAY
   ========================================================= */

function showError(message) {

    errorMessage.textContent =
        message;

    showOnly(
        errorState
    );

}


/* =========================================================
   MAIN SUPPORT REQUEST
   ========================================================= */

submitBtn.addEventListener(
    "click",
    async () => {

        const description =
            issueDescription.value.trim();


        /* ---------------------------------------------
           Validation
        --------------------------------------------- */

        if (!description) {

            showError(
                "Please describe the technical issue before submitting."
            );

            issueDescription.focus();

            return;

        }


        if (description.length < 8) {

            showError(
                "Please provide a little more detail about the issue."
            );

            issueDescription.focus();

            return;

        }


        /* ---------------------------------------------
           IMPORTANT ARCHITECTURE DECISION
        ----------------------------------------------

           We send ONLY the issue description to the
           existing "question" field.

           Why?

           Our current n8n workflow expects:

           {
               "question": "..."
           }

           Also, our current escalation rule checks
           the question text for "production".

           Sending the UI's default environment value
           into that same text could accidentally turn
           every request into a production escalation.

           We will integrate the additional context into
           n8n properly later rather than creating a
           hidden logic bug now.
        --------------------------------------------- */

        const payload = {

            question: description

        };


        /* ---------------------------------------------
           Loading state
        --------------------------------------------- */

        showOnly(
            loadingState
        );

        setLoading(
            true
        );


        try {

            /* -----------------------------------------
               Send request to n8n
            ----------------------------------------- */

            
const response = await fetch(WEBHOOK_URL, {
    method: "POST",
    headers: {
        "Content-Type": "application/x-www-form-urlencoded"
    },
    body: new URLSearchParams(
        Object.entries(payload).map(([key, value]) => [
            key,
            String(value ?? "")
        ])
    ).toString()
});



            /* -----------------------------------------
               HTTP status validation
            ----------------------------------------- */

            if (!response.ok) {

                throw new Error(
                    `Support workflow returned HTTP ${response.status}.`
                );

            }


            /* -----------------------------------------
               Parse response
            ----------------------------------------- */

            const rawData =
                await response.json();


            console.log(
                "SupportIQ response:",
                rawData
            );


            /* -----------------------------------------
               Display result
            ----------------------------------------- */

            displayResponse(
                rawData
            );


        } catch (error) {

            console.error(
                "SupportIQ request error:",
                error
            );


            showError(
                "SupportIQ could not connect to the support workflow. " +
                "Make sure n8n is running and the test webhook is listening."
            );


        } finally {

            setLoading(
                false
            );

        }

    }
);


/* =========================================================
   NEW REQUEST
   ========================================================= */

newRequestBtn.addEventListener(
    "click",
    () => {

        issueDescription.value = "";

        serviceName.value = "";

        environment.value =
            "Not specified";

        technicalArea.value =
            "Not sure";


        charCount.textContent =
            "0 / 1000";


        showOnly(
            emptyState
        );


        issueDescription.focus();

    }
);


/* =========================================================
   INITIAL STATE
   ========================================================= */

showOnly(
    emptyState
);