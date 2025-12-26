# Pathfinding

## setTarget(pos: Vec2)
Search for a path to target, follow it if found

# Simple movement

## seekAgent(target: GameObj<AgentComp>)
Move towards agent.

## fleeAgent(target: GameObj<AgentComp>)
Move away from agent.

# Predicting

## interceptAgent(target: GameObj<AgentComp>)
Tries to intercept the agent by extrapolating its movement and adjusting own movement.

## avoidAgents(targets: GameObj<AgentComp>[])
Avoid colliding with agents.

# Swarming

## cohereWithAgents(targets: GameObj<AgentComp>[], distance: number, angle: number)
Agent is attracted towards the centroid of the given agents if the agent is within the given distance and looking within the given angle.

## separateFromAgents(targets: GameObj<AgentComp>[], distance: number, angle: number)
Agent is repelled away from the centroid of the given agents if the agent is within the given distance and looking within the given angle.

## alignWithAgents(targets: GameObj<AgentComp>[], distance: number, angle: number)
Angle of the agent is aligned with the given agents if the agent is within the given distance and looking within the given angle.