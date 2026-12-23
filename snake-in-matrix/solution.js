var finalPositionOfSnake = function(n, commands) {
  let row = 0;
  let col = 0;

  for (let i = 0; i < commands.length; i++) {
    if (commands[i] === "RIGHT") col += 1;
    else if (commands[i] === "DOWN") row += 1;
    else if (commands[i] === "UP") row -= 1;
    else col -= 1;
  }

  return row * n + col;
};
