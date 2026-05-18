function decodeSantaPin(code) {
  const blocks = code.match(/\[[^\]]+\]/g);
  if (!blocks) return null;

  const result = [];

  for (const block of blocks) {
    const content = block.slice(1, -1);

    if (content === "<") {
      if (result.length === 0) return null;
      result.push(result[result.length - 1]);
      continue;
    }

    let digit = Number(content[0]);

    for (let i = 1; i < content.length; i++) {
      if (content[i] === "+") {
        digit = (digit + 1) % 10;
      } else if (content[i] === "-") {
        digit = (digit - 1 + 10) % 10;
      }
    }

    result.push(digit);
  }

  return result.length < 4 ? null : result.join("");
}

console.log(decodeSantaPin("[1++][2-][3+][<]")); // "3144"
console.log(decodeSantaPin("[9+][0-][4][<]")); // "0944"
console.log(decodeSantaPin("[1+][2-]")); // null
