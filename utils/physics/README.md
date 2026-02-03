# Physics Utilities

Python utilities for ball physics calculations and simulations.

## Overview

This module provides two main functions for physics simulations:
1. **Bounce Simulation** - Calculate successive bounce heights with energy decay
2. **Trajectory Calculation** - Compute vertical ball motion under gravity

## Functions

### `bounce_ball(initial_height, bounce_coefficient=0.8, min_height=0.1)`

Simulates a bouncing ball and returns the heights of each bounce.

**Parameters:**
- `initial_height` (float): Starting height of the ball in meters
- `bounce_coefficient` (float, optional): Energy retained after each bounce (0-1). Default: 0.8
- `min_height` (float, optional): Minimum height to continue bouncing in meters. Default: 0.1

**Returns:**
- `list`: List of bounce heights in meters

**Example:**
```python
from utils.physics.balls import bounce_ball

# Simulate a ball dropped from 10 meters with 80% energy retention
bounces = bounce_ball(10, 0.8)
print(f"Number of bounces: {len(bounces)}")
print(f"Heights: {bounces}")
```

**Output:**
```
Number of bounces: 11
Heights: [10, 8.0, 6.4, 5.12, 4.096, ...]
```

### `calculate_ball_trajectory(initial_velocity, gravity=9.81, time_step=0.1, total_time=5.0)`

Calculates the trajectory of a ball thrown vertically.

**Parameters:**
- `initial_velocity` (float): Initial velocity in m/s (positive = upward)
- `gravity` (float, optional): Gravitational acceleration in m/s². Default: 9.81
- `time_step` (float, optional): Time between calculations in seconds. Default: 0.1
- `total_time` (float, optional): Total simulation time in seconds. Default: 5.0

**Returns:**
- `list`: List of tuples `(time, height, velocity)` representing the trajectory

**Example:**
```python
from utils.physics.balls import calculate_ball_trajectory

# Calculate trajectory of a ball thrown upward at 20 m/s
trajectory = calculate_ball_trajectory(20, gravity=9.81)

# Print first 5 data points
for t, h, v in trajectory[:5]:
    print(f"t={t:.1f}s: height={h:.2f}m, velocity={v:.2f}m/s")
```

**Output:**
```
t=0.0s: height=0.00m, velocity=20.00m/s
t=0.1s: height=1.90m, velocity=19.02m/s
t=0.2s: height=3.71m, velocity=18.04m/s
t=0.3s: height=5.42m, velocity=17.06m/s
t=0.4s: height=7.04m, velocity=16.08m/s
```

## Running the Examples

The module includes example usage that can be run directly:

```bash
cd utils/physics
python balls.py
```

This will demonstrate both functions with sample parameters.

## Integration with Web Application

While these Python utilities are currently standalone, they could be integrated with the web-based ball physics simulation in several ways:

1. **API Endpoint**: Create a Flask/FastAPI server to serve physics calculations
2. **Pre-computation**: Use Python to generate lookup tables for the JavaScript simulation
3. **Validation**: Verify JavaScript physics calculations match Python implementation

## Physics Notes

- **Bounce Coefficient**: Represents the ratio of velocity after bounce to velocity before bounce. A value of 0.8 means the ball retains 80% of its energy after each bounce (realistic for rubber balls).
- **Gravity**: Earth's gravity is approximately 9.81 m/s². The simulation uses this by default, but can be adjusted for different scenarios.
- **Time Step**: Smaller time steps provide more accurate results but require more computation. 0.1 seconds is a good balance for most use cases.

## Future Enhancements

Potential additions to this module:
- Horizontal motion with air resistance
- 2D/3D trajectory calculations
- Collision detection between multiple balls
- Angular momentum and rotation
- Different ball materials with varying properties
