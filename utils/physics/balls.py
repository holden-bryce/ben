def bounce_ball(initial_height, bounce_coefficient=0.8, min_height=0.1):
    """
    Simulate a bouncing ball and return the heights of each bounce.

    Args:
        initial_height: Starting height of the ball (meters)
        bounce_coefficient: Energy retained after each bounce (0-1)
        min_height: Minimum height to continue bouncing (meters)

    Returns:
        List of bounce heights
    """
    heights = [initial_height]
    current_height = initial_height

    while current_height * bounce_coefficient >= min_height:
        current_height *= bounce_coefficient
        heights.append(current_height)

    return heights


def calculate_ball_trajectory(initial_velocity, gravity=9.81, time_step=0.1, total_time=5.0):
    """
    Calculate the trajectory of a ball thrown vertically.

    Args:
        initial_velocity: Initial velocity in m/s (positive = upward)
        gravity: Gravitational acceleration (m/s²)
        time_step: Time between calculations (seconds)
        total_time: Total simulation time (seconds)

    Returns:
        List of tuples (time, height, velocity)
    """
    trajectory = []
    time = 0
    height = 0
    velocity = initial_velocity

    while time <= total_time and height >= 0:
        trajectory.append((time, height, velocity))
        velocity -= gravity * time_step
        height += velocity * time_step
        time += time_step

    return trajectory


if __name__ == "__main__":
    # Example usage
    print("Bounce simulation:")
    bounces = bounce_ball(10, 0.8)
    for i, height in enumerate(bounces):
        print(f"Bounce {i}: {height:.2f}m")

    print("\nTrajectory simulation:")
    trajectory = calculate_ball_trajectory(20)
    for t, h, v in trajectory[:10]:
        print(f"t={t:.1f}s: height={h:.2f}m, velocity={v:.2f}m/s")
