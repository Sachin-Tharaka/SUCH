function toggleMenu() {
  const menu = document.querySelector(".menu-links");
  const icon = document.querySelector(".hamburger-icon");
  menu.classList.toggle("open");
  icon.classList.toggle("open");
}
(function () {
    const root = document.getElementById("xai");
    if (!root) return;

    const stages = [
        {
            title: "Machine Learning Fundamentals",
            duration: "1–2 weeks",
            description: "Build the basic knowledge required to understand ML models.",
            tasks: [
                "Understand Artificial Intelligence and Machine Learning.",
                "Learn supervised and unsupervised learning.",
                "Understand classification and regression.",
                "Learn training, validation and testing datasets.",
                "Understand overfitting and underfitting.",
                "Learn accuracy, precision, recall, F1-score and confusion matrix.",
                "Understand basic neural network architecture."
            ]
        },
        {
            title: "XAI Fundamentals",
            duration: "1 week",
            description: "Understand why explanations are needed and how they work.",
            tasks: [
                "Understand the black-box problem in AI.",
                "Learn the difference between interpretability and explainability.",
                "Understand white-box and black-box models.",
                "Learn global and local explanations.",
                "Understand model-agnostic and model-specific explanations.",
                "Explore real-world applications of XAI."
            ]
        },
        {
            title: "Core XAI Techniques",
            duration: "2–3 weeks",
            description: "Learn the most widely used explanation techniques.",
            tasks: [
                "Learn SHAP and Shapley values.",
                "Understand LIME and local surrogate models.",
                "Learn permutation feature importance.",
                "Understand Partial Dependence Plots.",
                "Learn Grad-CAM and saliency maps.",
                "Understand Integrated Gradients.",
                "Compare model-agnostic and model-specific techniques."
            ]
        },
        {
            title: "Evaluation of Explanations",
            duration: "1–2 weeks",
            description: "Understand how to determine whether an explanation is actually good.",
            tasks: [
                "Understand explanation faithfulness.",
                "Study explanation stability and consistency.",
                "Understand robustness of explanations.",
                "Learn explanation completeness.",
                "Understand human interpretability and usability.",
                "Study quantitative and qualitative evaluation methods.",
                "Compare different explanation evaluation frameworks."
            ]
        },
        {
            title: "Research Application",
            duration: "2–3 weeks",
            description: "Apply your knowledge to intrusion detection and malware analysis.",
            tasks: [
                "Understand ML-based intrusion detection systems.",
                "Understand ML-based malware classification.",
                "Identify the features used by detection models.",
                "Explore SHAP and LIME on security datasets or pre-trained models.",
                "Read research papers applying XAI to intrusion detection.",
                "Read research papers applying XAI to malware analysis.",
                "Compare how existing studies evaluate explanations.",
                "Identify research gaps and potential research questions."
            ]
        }
    ];

    const storageKey = "xai-roadmap-progress-v1";
    let completed = new Set();

    try {
        completed = new Set(
            JSON.parse(localStorage.getItem(storageKey) || "[]")
        );
    } catch (e) {}

    const total = stages.reduce(
        (sum, stage) => sum + stage.tasks.length, 0
    );

    const stageContainer = root.querySelector("#xai-stages");

    function saveProgress() {
        try {
            localStorage.setItem(
                storageKey,
                JSON.stringify([...completed])
            );
        } catch (e) {}
    }

    function updateProgress() {
        const count = completed.size;
        const percentage = Math.round(count / total * 100);

        root.querySelector("#xai-percent").textContent =
            percentage + "%";

        root.querySelector("#xai-overall-fill").style.width =
            percentage + "%";

        root.querySelector("#xai-count").textContent =
            count + " of " + total + " activities completed";

        root.querySelector("#xai-remaining").textContent =
            (total - count) + " remaining";
    }

    function renderStages() {
        stageContainer.innerHTML = "";

        stages.forEach((stage, i) => {
            const section = document.createElement("div");
            section.className = "xai-stage";

            const done = stage.tasks.filter(
                (_, j) => completed.has(i + "-" + j)
            ).length;

            const percentage = Math.round(
                done / stage.tasks.length * 100
            );

            const isComplete = done === stage.tasks.length;

            const toggle = document.createElement("button");
            toggle.type = "button";
            toggle.className = "xai-stage-toggle";
            toggle.setAttribute("aria-expanded", i === 0);

            const top = document.createElement("div");
            top.className = "xai-stage-top";

            const tag = document.createElement("span");
            tag.className = "xai-tag" +
                (isComplete ? " complete" : "");

            tag.textContent = isComplete
                ? "Completed"
                : "Stage " + (i + 1);

            const duration = document.createElement("span");
            duration.className = "xai-duration";
            duration.textContent = stage.duration;

            top.append(tag, duration);

            const title = document.createElement("div");
            title.className = "xai-stage-name";
            title.textContent = stage.title;

            const description = document.createElement("div");
            description.className = "xai-description";
            description.textContent = stage.description;

            const meta = document.createElement("div");
            meta.className = "xai-stage-meta";

            const count = document.createElement("span");
            count.textContent = done + " of " +
                stage.tasks.length + " completed";

            const percent = document.createElement("span");
            percent.textContent = percentage + "%";

            meta.append(count, percent);

            const track = document.createElement("div");
            track.className = "xai-mini-track";

            const fill = document.createElement("div");
            fill.className = "xai-mini-fill";
            fill.style.width = percentage + "%";

            track.append(fill);

            toggle.append(top, title, description, meta, track);

            const tasks = document.createElement("div");
            tasks.className = "xai-tasks";
            tasks.hidden = i !== 0;

            toggle.addEventListener("click", function () {
                tasks.hidden = !tasks.hidden;
                toggle.setAttribute(
                    "aria-expanded",
                    String(!tasks.hidden)
                );
            });

            stage.tasks.forEach((task, j) => {
                const label = document.createElement("label");
                label.className = "xai-task";

                const checkbox = document.createElement("input");
                checkbox.type = "checkbox";
                checkbox.checked = completed.has(i + "-" + j);

                const text = document.createElement("span");
                text.textContent = task;

                checkbox.addEventListener("change", function () {
                    const key = i + "-" + j;

                    if (checkbox.checked) {
                        completed.add(key);
                    } else {
                        completed.delete(key);
                    }

                    saveProgress();
                    renderStages();
                });

                label.append(checkbox, text);
                tasks.append(label);
            });

            section.append(toggle, tasks);
            stageContainer.append(section);
        });

        updateProgress();
    }

    root.querySelector("#xai-reset").addEventListener(
        "click", function () {
            if (confirm("Reset all XAI learning progress?")) {
                completed.clear();
                saveProgress();
                renderStages();
            }
        }
    );

    root.querySelector("#xai-expand").addEventListener(
        "click", function () {
            root.querySelectorAll(".xai-tasks").forEach(tasks => {
                tasks.hidden = false;
                tasks.previousElementSibling.setAttribute(
                    "aria-expanded", "true"
                );
            });
        }
    );

    root.querySelector("#xai-collapse").addEventListener(
        "click", function () {
            root.querySelectorAll(".xai-tasks").forEach(tasks => {
                tasks.hidden = true;
                tasks.previousElementSibling.setAttribute(
                    "aria-expanded", "false"
                );
            });
        }
    );

    renderStages();
})();
