import { MigrateUpArgs, MigrateDownArgs, sql } from '@payloadcms/db-vercel-postgres'

export async function up({ db, payload, req }: MigrateUpArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects" ADD COLUMN "screens_keep_background_in_light_mode" boolean DEFAULT false;
  ALTER TABLE "_projects_v" ADD COLUMN "version_screens_keep_background_in_light_mode" boolean DEFAULT false;`)
}

export async function down({ db, payload, req }: MigrateDownArgs): Promise<void> {
  await db.execute(sql`
   ALTER TABLE "projects" DROP COLUMN "screens_keep_background_in_light_mode";
  ALTER TABLE "_projects_v" DROP COLUMN "version_screens_keep_background_in_light_mode";`)
}
