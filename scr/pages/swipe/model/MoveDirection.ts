export const MoveDirection = {
    left: "left",
    right: "rigth",
    up: "up",
    down: "down",
} as const;

export type MoveDirection = typeof MoveDirection[keyof typeof MoveDirection];