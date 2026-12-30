CREATE TABLE courses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    instructor TEXT NOT NULL,
    level TEXT NOT NULL CHECK (
        level IN ('beginner', 'intermediate', 'advanced')
    ),
    credits INTEGER CHECK (credits BETWEEN 1 AND 10),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE lessons (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    course_id UUID NOT NULL REFERENCES courses(id)
        ON DELETE CASCADE,
    title TEXT NOT NULL,
    duration_min INTEGER NOT NULL CHECK (duration_min > 0),
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);