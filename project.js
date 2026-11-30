document.addEventListener("DOMContentLoaded", function () {

    // ===============================
    // STATISTICAL METHODS DATA
    // ===============================

    const methods = {

        descriptive: {

            title: "Descriptive Statistics",

            description:
                "Descriptive statistics are numerical measures used to summarise and describe the main characteristics of a dataset. They help researchers understand the central tendency, variability and distribution of observations.",

            working:
                "The mean is calculated by dividing the sum of all scores by the number of observations. The standard deviation measures how widely scores vary around the mean. Percentages describe the proportion of observations belonging to different categories.",

            purpose:
                "We used descriptive statistics to understand the overall distribution of PHQ-9 scores, symptom severity categories and patterns among the 103 participants.",

            result:
                "Mean = 8.16 | SD = 4.14",

            interpretation:
                "The average PHQ-9 score was within the mild symptom range. The standard deviation indicates variability in scores among participants. Approximately 33% scored 10 or above.",

            code: `import numpy as np

# Synthetic PHQ-9 scores
scores = [4, 6, 8, 10, 12]

# Calculate the mean
mean = np.mean(scores)

# Calculate sample standard deviation
sd = np.std(scores, ddof=1)

# Calculate percentage scoring 10 or above
percentage = np.mean(np.array(scores) >= 10) * 100

print("Mean:", mean)
print("Standard Deviation:", sd)
print("Percentage:", percentage)`,

            codeExplanation:
                "NumPy provides mathematical functions for numerical analysis. The mean() function calculates the average, while std() calculates standard deviation. Setting ddof=1 calculates the sample standard deviation. The final calculation determines the percentage of scores at or above 10.",

            limitations:
                "Descriptive statistics summarise the observed sample but cannot establish causation or determine whether differences between groups are statistically significant. An average score may also hide individual differences."

        },

        shapiro: {

            title: "Shapiro–Wilk Test",

            description:
                "The Shapiro–Wilk test is a statistical normality test used to assess whether a sample is consistent with a normally distributed population.",

            working:
                "The test compares the ordered observations with the values expected under a normal distribution. Its null hypothesis assumes that the population is normally distributed. A small p-value provides evidence against this assumption.",

            purpose:
                "We examined the distribution of PHQ-9 scores before selecting appropriate statistical tests for comparing student groups.",

            result:
                "Shapiro–Wilk p = 0.057",

            interpretation:
                "The p-value was slightly above 0.05. Therefore, normality was not rejected at the 5% significance level. However, because the result was close to the threshold and some groups were small, non-parametric tests were selected.",

            code: `from scipy.stats import shapiro

# Synthetic PHQ-9 scores
scores = [3, 4, 6, 7, 8, 9, 12, 15]

# Perform normality test
statistic, p = shapiro(scores)

print("W statistic:", statistic)
print("p-value:", p)

if p < 0.05:
    print("Reject normality assumption")
else:
    print("Normality not rejected")`,

            codeExplanation:
                "The shapiro() function from SciPy returns the W test statistic and the p-value. The conditional statement compares the p-value with the selected significance level of 0.05.",

            limitations:
                "A non-significant result does not prove that the data are normally distributed. The test is sensitive to sample size and should ideally be considered alongside graphical methods such as histograms and Q-Q plots."

        },

        mannwhitney: {

            title: "Mann–Whitney U Test",

            description:
                "The Mann–Whitney U test is a non-parametric statistical test used to compare observations between two independent groups. It does not require normally distributed scores.",

            working:
                "Observations from both groups are combined and ranked from lowest to highest. The test examines differences in the ranks between the two groups to evaluate whether their distributions differ.",

            purpose:
                "We used this test to compare PHQ-9 scores between students with and without previous counselling, identified mental difficulties and hesitation to seek help.",

            result:
                "Previous counselling: p = 0.0039",

            interpretation:
                "Students who had previously received counselling had a mean PHQ-9 score of 11.90, compared with 7.75 among those who had not. The test indicated a statistically significant difference between the groups.",

            code: `from scipy.stats import mannwhitneyu

# Synthetic scores for two independent groups
group_a = [9, 12, 14, 15, 17]
group_b = [3, 5, 7, 8, 10]

# Perform Mann-Whitney U test
statistic, p = mannwhitneyu(
    group_a,
    group_b,
    alternative="two-sided"
)

print("U statistic:", statistic)
print("p-value:", p)

if p < 0.05:
    print("Statistically significant")
else:
    print("Not statistically significant")`,

            codeExplanation:
                "The mannwhitneyu() function compares two independent samples using their ranks. The two-sided alternative tests for differences in either direction. The function returns the U statistic and the corresponding p-value.",

            limitations:
                "The test does not establish causation or directly measure the difference between group means. Higher scores among students who received counselling do not imply that counselling caused those higher scores."

        },

        kruskal: {

            title: "Kruskal–Wallis Test",

            description:
                "The Kruskal–Wallis test is a non-parametric statistical method used to compare three or more independent groups. It is commonly used as an alternative to one-way ANOVA when normality assumptions are not appropriate.",

            working:
                "All observations are combined and ranked. The test compares the ranks across the groups to determine whether there is statistical evidence that at least one group differs from the others.",

            purpose:
                "We used this method to examine differences in PHQ-9 scores across daily screen-time categories, academic years and university groups. Only groups containing at least three respondents were included in our group comparisons.",

            result:
                "Daily screen time: p = 0.2049",

            interpretation:
                "The p-value was above 0.05. Therefore, the study did not find sufficient statistical evidence of differences in PHQ-9 scores across the included screen-time groups.",

            code: `from scipy.stats import kruskal

# Synthetic scores for three independent groups
group_a = [4, 6, 8, 9, 10]
group_b = [5, 7, 9, 11, 12]
group_c = [6, 8, 10, 12, 14]

# Perform Kruskal-Wallis test
statistic, p = kruskal(
    group_a,
    group_b,
    group_c
)

print("H statistic:", statistic)
print("p-value:", p)

if p < 0.05:
    print("Statistically significant")
else:
    print("Not statistically significant")`,

            codeExplanation:
                "The kruskal() function accepts multiple independent groups and compares their ranks. It returns the H statistic and a p-value. If the overall result is significant, additional post-hoc comparisons may be needed to identify which groups differ.",

            limitations:
                "The test does not identify which specific groups differ. Small sample sizes can reduce statistical power, and a non-significant result does not prove that all groups are identical."

        }

    };


    // ===============================
    // DISPLAY SELECTED METHOD
    // ===============================

    const methodButtons =
        document.querySelectorAll(".stat-method");

    function displayMethod(methodName) {

        const method = methods[methodName];

        if (!method) return;

        document.getElementById("statTitle")
            .textContent = method.title;

        document.getElementById("statDescription")
            .textContent = method.description;

        document.getElementById("statWorking")
            .textContent = method.working;

        document.getElementById("statPurpose")
            .textContent = method.purpose;

        document.getElementById("statResult")
            .textContent = method.result;

        document.getElementById("statInterpretation")
            .textContent = method.interpretation;

        document.getElementById("pythonCode")
            .textContent = method.code;

        document.getElementById("statCodeExplanation")
            .textContent = method.codeExplanation;

        document.getElementById("statLimitations")
            .textContent = method.limitations;

        document.getElementById("copyPython")
            .textContent = "Copy Code";

    }


    // ===============================
    // METHOD BUTTONS
    // ===============================

    methodButtons.forEach(button => {

        button.addEventListener("click", function () {

            methodButtons.forEach(btn => {
                btn.classList.remove("active");
            });

            this.classList.add("active");

            displayMethod(this.dataset.method);

        });

    });

    displayMethod("descriptive");


    // ===============================
    // COPY PYTHON CODE
    // ===============================

    const copyButton =
        document.getElementById("copyPython");

    copyButton.addEventListener("click", async function () {

        const code =
            document.getElementById("pythonCode").textContent;

        try {

            await navigator.clipboard.writeText(code);

            copyButton.textContent = "Copied!";

        } catch (error) {

            // Select code for manual copying
            const range = document.createRange();

            range.selectNodeContents(
                document.getElementById("pythonCode")
            );

            const selection = window.getSelection();

            selection.removeAllRanges();
            selection.addRange(range);

            copyButton.textContent = "Press Ctrl+C";

        }

        setTimeout(function () {

            copyButton.textContent = "Copy Code";

        }, 2000);

    });


    // ===============================
    // INTERACTIVE P-VALUE EXPLORER
    // ===============================

    const slider =
        document.getElementById("pValueSlider");

    const pDisplay =
        document.getElementById("pValueDisplay");

    const pStatus =
        document.getElementById("pValueStatus");

    const pExplanation =
        document.getElementById("pValueExplanation");

    const pFeedback =
        document.getElementById("pValueFeedback");


    function updatePValue() {

        const p = Number(slider.value);

        pDisplay.textContent = "p = " + p.toFixed(4);

        if (p < 0.05) {

            pStatus.textContent =
                "Statistically Significant";

            pExplanation.textContent =
                "There is sufficient statistical evidence to reject the null hypothesis at the selected 5% significance level.";

            pFeedback.classList.remove("not-significant");

        } else {

            pStatus.textContent =
                "Not Statistically Significant";

            pExplanation.textContent =
                "There is insufficient statistical evidence to reject the null hypothesis at the selected 5% significance level.";

            pFeedback.classList.add("not-significant");

        }

    }

    slider.addEventListener("input", updatePValue);

    updatePValue();

});