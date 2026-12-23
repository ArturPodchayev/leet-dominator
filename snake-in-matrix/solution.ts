function finalPositionOfSnake(n: number, commands: string[]): number {
    let position = 0
    for (const command of commands) {
        switch (command) {
            case 'UP':
                position -= n
                break
            case 'RIGHT': 
                position++
                break
            case 'DOWN':
                position += n
                break
            case 'LEFT':
                position--
                break
        }
    }

    return position
};
