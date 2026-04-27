-- Daily feature table example
select
    user_id,
    date_trunc('day', timestamp) as event_date,
    avg(heart_rate) as avg_heart_rate,
    avg(blood_glucose) as avg_glucose,
    avg(sleep_hours) as avg_sleep_hours,
    sum(steps) as total_steps,
    avg(symptom_severity) as avg_symptom_severity
from health_events
group by 1, 2;
