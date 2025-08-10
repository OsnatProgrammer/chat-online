import pool from "./db";
import { PoolClient } from "pg";

async function initializeDatabase() {
  console.log("Starting database initialization...");

  let client: PoolClient | null = null;
  try {
    client = await pool.connect();

    console.log("Dropping existing tables...");
    await client.query("DROP TABLE IF EXISTS public.audit_logs CASCADE;");
    await client.query("DROP TABLE IF EXISTS public.messages CASCADE;");
    await client.query("DROP TABLE IF EXISTS public.users CASCADE;");
    console.log("Tables dropped successfully.");

    console.log("Creating public.users table...");
    await client.query(`
            CREATE TABLE public.users (
                id serial4 NOT NULL,
                user_name varchar(255) NOT NULL,
                "password" varchar(255) NOT NULL,
                "role" varchar(10) NOT NULL,
                created_at timestamp DEFAULT now() NOT NULL,
                last_active_at timestamp NULL,
                CONSTRAINT users_pkey PRIMARY KEY (id),
                CONSTRAINT users_role_check CHECK (((role)::text = ANY ((ARRAY['user'::character varying, 'admin'::character varying])::text[])))
            );
        `);

    console.log("Creating public.messages table...");
    await client.query(`
            CREATE TABLE public.messages (
                id serial4 NOT NULL,
                user_id int4 NOT NULL,
                "content" text NOT NULL,
                created_at timestamptz DEFAULT now() NOT NULL,
                edited_at timestamptz NULL,
                deleted bool DEFAULT false NOT NULL,
                CONSTRAINT messages_pkey PRIMARY KEY (id)
            );
        `);

    await client.query(`
            ALTER TABLE public.messages ADD CONSTRAINT messages_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;
        `);

    console.log("Creating public.audit_logs table...");
    await client.query(`
            CREATE TABLE public.audit_logs (
                id serial4 NOT NULL,
                user_id int4 NOT NULL,
                "action" text NOT NULL,
                message_id int4 NULL,
                created_at timestamp DEFAULT now() NOT NULL,
                CONSTRAINT audit_logs_pkey PRIMARY KEY (id)
            );
        `);

    await client.query(`
            ALTER TABLE public.audit_logs ADD CONSTRAINT audit_logs_message_id_fkey FOREIGN KEY (message_id) REFERENCES public.messages(id) ON DELETE SET NULL;
        `);
    await client.query(`
            ALTER TABLE public.audit_logs ADD CONSTRAINT audit_logs_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.users(id) ON DELETE CASCADE;
        `);

    console.log("Database initialization completed successfully!");
  } catch (error) {
    console.error("Error during database initialization:", error);
    throw error;
  } finally {
    if (client) {
      client.release();
    }
    console.log("Database connection released.");
  }
}

export default initializeDatabase;
