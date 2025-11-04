function main() {
    const light_Hit = -3;
    const med_Hit = -6;
    const hard_Hit = -9;
    const draw = -15;
    const punch = 2;
    const bend = 7;
    const upset = 13;
    const shrink = 16;

    const input = parseInt(document.getElementById("inputValue").value) || 0;
    const finalLastReq = document.getElementById("finalLastReq").value;
    const secondLastReq = document.getElementById("secondLastReq").value;
    const thirdLastReq = document.getElementById("thirdLastReq").value;

    const valueMap = new Map([
        ["Light Hit", light_Hit],
        ["Medium Hit", med_Hit],
        ["Hard Hit", hard_Hit],
        ["Draw", draw],
        ["Punch", punch],
        ["Bend", bend],
        ["Upset", upset],
        ["Shrink", shrink],
        ["None", 0],
    ]);

    const finalLastReqValue = valueMap.get(finalLastReq) ?? 0;
    const secondLastReqValue = valueMap.get(secondLastReq) ?? 0;
    const thirdLastReqValue = valueMap.get(thirdLastReq) ?? 0;

    let trueGoal = 0;
    if (secondLastReqValue == 0) {
        trueGoal = input - finalLastReqValue;
    } else if (thirdLastReqValue == 0) {
        trueGoal = input - finalLastReqValue - secondLastReqValue;
    } else {
        trueGoal = input - finalLastReqValue - secondLastReqValue - thirdLastReqValue;
    }

    let bendAmount = 0;
    let shrinkAmount = 0;
    let punchAmount = 0;
    let runningGoal = trueGoal;

    if (isOdd(runningGoal)) {
        bendAmount = 1;
        runningGoal -= bend;
    }

    const shrinkAmountUnround = runningGoal / shrink;
    shrinkAmount = Math.floor(shrinkAmountUnround);
    punchAmount = ((shrinkAmountUnround - shrinkAmount) * shrink) / punch;

    let output = `To reach the perfect forge of ${input} (true goal: ${trueGoal}), you will need:\n`;
    if (isOdd(trueGoal)) output += `- ${bendAmount} × Bends\n`;
    output += `- ${shrinkAmount} × Shrinks\n`;
    output += `- ${punchAmount} × Punches\nThen:\n`;
    if (thirdLastReq !== "None") output += `- ${thirdLastReq}\n`;
    if (secondLastReq !== "None") output += `- ${secondLastReq}\n`;
    output += `- ${finalLastReq}`;

    document.getElementById("outputBox").innerText = output;
}

// Event listener (so button works cleanly)
document.addEventListener("DOMContentLoaded", () => {
    document.getElementById("runButton").addEventListener("click", main);
});

function isEven(n) {
    n = Number(n);
    return n === 0 || !!(n && !(n % 2));
}
function isOdd(n) {
    return isEven(Number(n) + 1);
}