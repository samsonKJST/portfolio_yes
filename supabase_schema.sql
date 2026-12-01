-- ============================================================================
-- Portfolio Jean Yves Diomandé — Schéma PostgreSQL & Sécurité RLS (Supabase)
-- Projet Supabase : zqnmpbdvpubvzetwnbjx
-- Compatibilité : Supabase PostgreSQL 15+ & Supabase Auth
-- Note : Aucune donnée fictive n'est insérée dans ce script de structure.
-- ============================================================================

-- ============================================================================
-- 1. FONCTION TRIGGER : mise à jour automatique de updated_at
-- ============================================================================
CREATE OR REPLACE FUNCTION public.handle_updated_at()
RETURNS trigger
LANGUAGE plpgsql
SET search_path = public
AS $$
BEGIN
  NEW.updated_at = timezone('utc', now());
  RETURN NEW;
END;
$$;

-- ============================================================================
-- 2. TABLE : profiles
-- Profil personnel, coordonnées, médias, statuts, KPI d'accueil, piliers
-- et télémétrie métrologique affichée sur les vues publiques
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.profiles (
  id                     uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id                uuid UNIQUE REFERENCES auth.users(id) ON DELETE SET NULL,

  -- Identité & titres
  profile_code           text NOT NULL DEFAULT '' UNIQUE,
  full_name              text NOT NULL CHECK (char_length(trim(full_name)) > 0),
  short_name             text NOT NULL CHECK (char_length(trim(short_name)) > 0),
  initials               text NOT NULL CHECK (char_length(trim(initials)) BETWEEN 1 AND 5),
  subtitle               text NOT NULL DEFAULT '',
  title                  text NOT NULL CHECK (char_length(trim(title)) > 0),
  hero_kicker            text NOT NULL DEFAULT '',
  bio                    text NOT NULL DEFAULT '',
  footer_bio             text NOT NULL DEFAULT '',

  -- Statuts opérationnels & badges publics
  operational_status     text NOT NULL DEFAULT '',
  current_site_badge     text NOT NULL DEFAULT '',
  availability_label     text NOT NULL DEFAULT '',
  is_available           boolean NOT NULL DEFAULT true,
  compliance_badge       text NOT NULL DEFAULT '',
  specialty_badge        text NOT NULL DEFAULT '',
  hero_badge_value       text NOT NULL DEFAULT '',
  hero_badge_label       text NOT NULL DEFAULT '',
  age_label              text NOT NULL DEFAULT '',
  personal_status_label  text NOT NULL DEFAULT '',

  -- Coordonnées publiques
  location               text NOT NULL DEFAULT '',
  secondary_location     text NOT NULL DEFAULT '',
  phone_primary          text NOT NULL DEFAULT '',
  phone_secondary        text NOT NULL DEFAULT '',
  email                  text NOT NULL DEFAULT '',
  linkedin_url           text NOT NULL DEFAULT '',
  whatsapp_url           text NOT NULL DEFAULT '',

  -- Médias (URLs Supabase Storage ou externes)
  portrait_url           text NOT NULL DEFAULT '',
  hero_photo_url         text NOT NULL DEFAULT '',
  cv_image_url           text NOT NULL DEFAULT '',

  -- Blocs structurés (KPI IND-01..04, 3 Piliers, Télémétrie Laboratoire)
  home_metrics           jsonb NOT NULL DEFAULT '[]'::jsonb,
  core_pillars           jsonb NOT NULL DEFAULT '[]'::jsonb,
  laboratory_telemetry   jsonb NOT NULL DEFAULT '{}'::jsonb,

  -- Visibilité & audit
  is_published           boolean NOT NULL DEFAULT true,
  created_at             timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at             timestamptz NOT NULL DEFAULT timezone('utc', now()),

  CONSTRAINT profiles_home_metrics_is_array CHECK (jsonb_typeof(home_metrics) = 'array'),
  CONSTRAINT profiles_core_pillars_is_array CHECK (jsonb_typeof(core_pillars) = 'array'),
  CONSTRAINT profiles_lab_telemetry_is_object CHECK (jsonb_typeof(laboratory_telemetry) = 'object')
);

-- ============================================================================
-- 3. TABLE : experiences
-- Expériences professionnelles et stages (Solibra CI, Ballo Ivoire Food, NETI)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.experiences (
  id                     uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id             uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,

  slug                   text NOT NULL UNIQUE CHECK (char_length(trim(slug)) > 0),
  ref_code               text NOT NULL DEFAULT '',
  company                text NOT NULL CHECK (char_length(trim(company)) > 0),
  company_short          text NOT NULL DEFAULT '',
  role                   text NOT NULL CHECK (char_length(trim(role)) > 0),
  contract_type          text NOT NULL DEFAULT '',
  location               text NOT NULL DEFAULT '',

  period_label           text NOT NULL CHECK (char_length(trim(period_label)) > 0),
  duration_label         text NOT NULL DEFAULT '',
  start_date             date,
  end_date               date,
  is_current             boolean NOT NULL DEFAULT false,
  is_featured            boolean NOT NULL DEFAULT false,
  status_badge           text NOT NULL DEFAULT '',

  summary                text NOT NULL DEFAULT '',
  missions_title         text NOT NULL DEFAULT 'Missions et Résultats Clés',
  missions               jsonb NOT NULL DEFAULT '[]'::jsonb,
  kpis                   jsonb NOT NULL DEFAULT '[]'::jsonb,
  media_items            jsonb NOT NULL DEFAULT '[]'::jsonb,
  applied_skills         text[] NOT NULL DEFAULT '{}'::text[],

  logo_url               text NOT NULL DEFAULT '',
  icon                   text NOT NULL DEFAULT 'factory',

  display_order          integer NOT NULL DEFAULT 0 CHECK (display_order >= 0),
  is_published           boolean NOT NULL DEFAULT true,
  created_at             timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at             timestamptz NOT NULL DEFAULT timezone('utc', now()),

  CONSTRAINT experiences_dates_valid CHECK (end_date IS NULL OR start_date IS NULL OR end_date >= start_date),
  CONSTRAINT experiences_missions_is_array CHECK (jsonb_typeof(missions) = 'array'),
  CONSTRAINT experiences_kpis_is_array CHECK (jsonb_typeof(kpis) = 'array'),
  CONSTRAINT experiences_media_is_array CHECK (jsonb_typeof(media_items) = 'array')
);

-- ============================================================================
-- 4. TABLE : educations
-- Formations académiques & diplômes (BTS IACC, BAC F7, BEPC, CEPE)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.educations (
  id                     uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id             uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,

  period_label           text NOT NULL CHECK (char_length(trim(period_label)) > 0),
  start_year             integer CHECK (start_year IS NULL OR start_year BETWEEN 1990 AND 2100),
  end_year               integer CHECK (end_year IS NULL OR end_year BETWEEN 1990 AND 2100),
  badge                  text NOT NULL DEFAULT '',
  icon                   text NOT NULL DEFAULT 'school',
  degree_title           text NOT NULL CHECK (char_length(trim(degree_title)) > 0),
  subtitle               text NOT NULL DEFAULT '',
  institution            text NOT NULL CHECK (char_length(trim(institution)) > 0),
  location               text NOT NULL DEFAULT '',
  details                text NOT NULL DEFAULT '',
  is_highlighted         boolean NOT NULL DEFAULT false,

  display_order          integer NOT NULL DEFAULT 0 CHECK (display_order >= 0),
  is_published           boolean NOT NULL DEFAULT true,
  created_at             timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at             timestamptz NOT NULL DEFAULT timezone('utc', now()),

  CONSTRAINT educations_years_valid CHECK (end_year IS NULL OR start_year IS NULL OR end_year >= start_year),
  CONSTRAINT educations_profile_degree_unique UNIQUE (profile_id, degree_title)
);

-- ============================================================================
-- 5. TABLE : certifications
-- Certifications & formations spécialisées (Pharma, Binance, Hasheur, IA, etc.)
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.certifications (
  id                     uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id             uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,

  code                   text NOT NULL UNIQUE CHECK (char_length(trim(code)) > 0),
  icon                   text NOT NULL DEFAULT 'workspace_premium',
  is_highlighted         boolean NOT NULL DEFAULT false,
  title                  text NOT NULL CHECK (char_length(trim(title)) > 0),
  description            text NOT NULL DEFAULT '',
  issuer                 text NOT NULL DEFAULT '',
  meta_label             text NOT NULL DEFAULT 'Domaine',
  meta_value             text NOT NULL DEFAULT '',
  credential_url         text NOT NULL DEFAULT '',
  issued_at              date,

  display_order          integer NOT NULL DEFAULT 0 CHECK (display_order >= 0),
  is_published           boolean NOT NULL DEFAULT true,
  created_at             timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at             timestamptz NOT NULL DEFAULT timezone('utc', now())
);

-- ============================================================================
-- 6. TABLE : skills
-- Compétences techniques (barres de maîtrise), protocoles de laboratoire
-- et parc d'instruments de métrologie
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.skills (
  id                     uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id             uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,

  skill_type             text NOT NULL CHECK (skill_type IN ('bar', 'protocol', 'instrument', 'domain')),
  category               text NOT NULL DEFAULT 'general',
  code                   text DEFAULT NULL,
  badge                  text NOT NULL DEFAULT '',
  title                  text NOT NULL CHECK (char_length(trim(title)) > 0),
  description            text NOT NULL DEFAULT '',
  level_label            text NOT NULL DEFAULT '',
  percent                integer CHECK (percent IS NULL OR percent BETWEEN 0 AND 100),
  bar_color              text NOT NULL DEFAULT 'bg-primary',
  column_index           smallint NOT NULL DEFAULT 1 CHECK (column_index IN (1, 2)),
  footer_tag             text NOT NULL DEFAULT '',
  status_label           text NOT NULL DEFAULT '',
  image_url              text NOT NULL DEFAULT '',
  icon                   text NOT NULL DEFAULT 'science',

  -- Pour les protocoles détaillés : { rows, modalTitle, objective, steps, safety }
  metadata               jsonb NOT NULL DEFAULT '{}'::jsonb,

  display_order          integer NOT NULL DEFAULT 0 CHECK (display_order >= 0),
  is_published           boolean NOT NULL DEFAULT true,
  created_at             timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at             timestamptz NOT NULL DEFAULT timezone('utc', now()),

  CONSTRAINT skills_code_not_blank CHECK (code IS NULL OR char_length(trim(code)) > 0),
  CONSTRAINT skills_metadata_is_object CHECK (jsonb_typeof(metadata) = 'object'),
  CONSTRAINT skills_profile_type_title_unique UNIQUE (profile_id, skill_type, title)
);

-- ============================================================================
-- 7. TABLE : projects
-- Projets R&D agroalimentaires, réalisations digitales, design Photoshop,
-- IA/Prompting, analyse Web3/Trading et cybersécurité
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.projects (
  id                     uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id             uuid NOT NULL REFERENCES public.profiles(id) ON DELETE CASCADE,
  experience_id          uuid REFERENCES public.experiences(id) ON DELETE SET NULL,
  certification_id       uuid REFERENCES public.certifications(id) ON DELETE SET NULL,

  slug                   text NOT NULL UNIQUE CHECK (char_length(trim(slug)) > 0),
  code                   text NOT NULL DEFAULT '',
  category               text NOT NULL CHECK (
                           category IN ('rd_agro', 'digital_design', 'ai_automation', 'fintech_web3', 'cybersecurity', 'other')
                         ),
  pillar_label           text NOT NULL DEFAULT '',
  title                  text NOT NULL CHECK (char_length(trim(title)) > 0),
  subtitle               text NOT NULL DEFAULT '',
  summary                text NOT NULL DEFAULT '',
  description            text NOT NULL DEFAULT '',

  image_url              text NOT NULL DEFAULT '',
  live_url               text NOT NULL DEFAULT '',
  repo_url               text NOT NULL DEFAULT '',
  icon                   text NOT NULL DEFAULT 'experiment',
  tags                   text[] NOT NULL DEFAULT '{}'::text[],
  metrics                jsonb NOT NULL DEFAULT '{}'::jsonb,
  status_badge           text NOT NULL DEFAULT '',
  is_featured            boolean NOT NULL DEFAULT false,

  display_order          integer NOT NULL DEFAULT 0 CHECK (display_order >= 0),
  is_published           boolean NOT NULL DEFAULT true,
  created_at             timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at             timestamptz NOT NULL DEFAULT timezone('utc', now()),

  CONSTRAINT projects_metrics_is_object CHECK (jsonb_typeof(metrics) = 'object')
);

-- ============================================================================
-- 8. TABLES DE LIAISON (N:N) : experience_skills & project_skills
-- Relient les compétences aux expériences et aux projets
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.experience_skills (
  experience_id          uuid NOT NULL REFERENCES public.experiences(id) ON DELETE CASCADE,
  skill_id               uuid NOT NULL REFERENCES public.skills(id) ON DELETE CASCADE,
  created_at             timestamptz NOT NULL DEFAULT timezone('utc', now()),
  PRIMARY KEY (experience_id, skill_id)
);

CREATE TABLE IF NOT EXISTS public.project_skills (
  project_id             uuid NOT NULL REFERENCES public.projects(id) ON DELETE CASCADE,
  skill_id               uuid NOT NULL REFERENCES public.skills(id) ON DELETE CASCADE,
  created_at             timestamptz NOT NULL DEFAULT timezone('utc', now()),
  PRIMARY KEY (project_id, skill_id)
);

-- ============================================================================
-- 9. TABLE : contact_messages
-- Messages envoyés depuis les formulaires publics (HomeView & InnovationsView)
-- Lecture/gestion strictement réservées à l'administrateur authentifié
-- ============================================================================
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id                     uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  sender_name            text NOT NULL CHECK (char_length(trim(sender_name)) > 0),
  company                text NOT NULL DEFAULT '',
  email                  text NOT NULL CHECK (char_length(trim(email)) > 3 AND position('@' IN email) > 1),
  phone                  text NOT NULL DEFAULT '',
  subject                text NOT NULL CHECK (char_length(trim(subject)) > 0),
  message                text NOT NULL CHECK (char_length(trim(message)) > 0),
  source_page            text NOT NULL DEFAULT 'home' CHECK (source_page IN ('home', 'innovations', 'other')),
  status                 text NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'read', 'archived')),
  created_at             timestamptz NOT NULL DEFAULT timezone('utc', now()),
  updated_at             timestamptz NOT NULL DEFAULT timezone('utc', now())
);

-- ============================================================================
-- 10. INDEX UTILES POUR LES PERFORMANCES DE LECTURE ET JOINTURES
-- ============================================================================
CREATE INDEX IF NOT EXISTS idx_profiles_published
  ON public.profiles (is_published);

CREATE INDEX IF NOT EXISTS idx_experiences_profile_pub_order
  ON public.experiences (profile_id, is_published, display_order);

CREATE INDEX IF NOT EXISTS idx_experiences_featured
  ON public.experiences (is_featured, is_published, display_order);

CREATE INDEX IF NOT EXISTS idx_educations_profile_pub_order
  ON public.educations (profile_id, is_published, display_order);

CREATE INDEX IF NOT EXISTS idx_certifications_profile_pub_order
  ON public.certifications (profile_id, is_published, display_order);

CREATE INDEX IF NOT EXISTS idx_skills_profile_type_cat_order
  ON public.skills (profile_id, skill_type, category, is_published, display_order);

CREATE UNIQUE INDEX IF NOT EXISTS idx_skills_code_unique
  ON public.skills (code)
  WHERE code IS NOT NULL;

CREATE INDEX IF NOT EXISTS idx_projects_profile_cat_order
  ON public.projects (profile_id, category, is_published, display_order);

CREATE INDEX IF NOT EXISTS idx_projects_experience_id
  ON public.projects (experience_id);

CREATE INDEX IF NOT EXISTS idx_projects_certification_id
  ON public.projects (certification_id);

CREATE INDEX IF NOT EXISTS idx_experience_skills_skill_id
  ON public.experience_skills (skill_id);

CREATE INDEX IF NOT EXISTS idx_project_skills_skill_id
  ON public.project_skills (skill_id);

CREATE INDEX IF NOT EXISTS idx_contact_messages_status_created
  ON public.contact_messages (status, created_at DESC);

-- ============================================================================
-- 11. TRIGGERS updated_at SUR TOUTES LES TABLES CONCERNÉES
-- ============================================================================
DROP TRIGGER IF EXISTS trg_profiles_updated_at ON public.profiles;
CREATE TRIGGER trg_profiles_updated_at
  BEFORE UPDATE ON public.profiles
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_experiences_updated_at ON public.experiences;
CREATE TRIGGER trg_experiences_updated_at
  BEFORE UPDATE ON public.experiences
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_educations_updated_at ON public.educations;
CREATE TRIGGER trg_educations_updated_at
  BEFORE UPDATE ON public.educations
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_certifications_updated_at ON public.certifications;
CREATE TRIGGER trg_certifications_updated_at
  BEFORE UPDATE ON public.certifications
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_skills_updated_at ON public.skills;
CREATE TRIGGER trg_skills_updated_at
  BEFORE UPDATE ON public.skills
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_projects_updated_at ON public.projects;
CREATE TRIGGER trg_projects_updated_at
  BEFORE UPDATE ON public.projects
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

DROP TRIGGER IF EXISTS trg_contact_messages_updated_at ON public.contact_messages;
CREATE TRIGGER trg_contact_messages_updated_at
  BEFORE UPDATE ON public.contact_messages
  FOR EACH ROW EXECUTE FUNCTION public.handle_updated_at();

-- ============================================================================
-- 12. FONCTION DE VÉRIFICATION ADMINISTRATEUR (SUPABASE AUTH + RLS)
-- Seul un utilisateur authentifié possédant explicitement "role": "admin"
-- dans app_metadata (non modifiable côté client) est reconnu administrateur.
-- Aucun lien via profiles.user_id n'octroie les droits admin, et la création
-- du premier profil administrateur fonctionne dès que le rôle est attribué.
-- ============================================================================
CREATE OR REPLACE FUNCTION public.is_admin()
RETURNS boolean
LANGUAGE sql
STABLE
SECURITY INVOKER
SET search_path = public, auth
AS $$
  SELECT
    auth.uid() IS NOT NULL
    AND COALESCE((auth.jwt() ->> 'role') = 'authenticated', false)
    AND COALESCE((auth.jwt() -> 'app_metadata' ->> 'role') = 'admin', false);
$$;

REVOKE ALL ON FUNCTION public.is_admin() FROM PUBLIC;
GRANT EXECUTE ON FUNCTION public.is_admin() TO authenticated;

-- ============================================================================
-- 13. ACTIVATION DE ROW LEVEL SECURITY (RLS)
-- ============================================================================
ALTER TABLE public.profiles          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experiences       ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.educations        ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certifications    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills            ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects          ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experience_skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.project_skills    ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages  ENABLE ROW LEVEL SECURITY;

-- ============================================================================
-- 14. POLITIQUES DE SÉCURITÉ RLS
-- ============================================================================

-- ---- profiles ----
DROP POLICY IF EXISTS "profiles_public_read" ON public.profiles;
CREATE POLICY "profiles_public_read"
  ON public.profiles FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

DROP POLICY IF EXISTS "profiles_admin_read" ON public.profiles;
CREATE POLICY "profiles_admin_read"
  ON public.profiles FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "profiles_admin_insert" ON public.profiles;
CREATE POLICY "profiles_admin_insert"
  ON public.profiles FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "profiles_admin_update" ON public.profiles;
CREATE POLICY "profiles_admin_update"
  ON public.profiles FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "profiles_admin_delete" ON public.profiles;
CREATE POLICY "profiles_admin_delete"
  ON public.profiles FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ---- experiences ----
DROP POLICY IF EXISTS "experiences_public_read" ON public.experiences;
CREATE POLICY "experiences_public_read"
  ON public.experiences FOR SELECT
  TO anon, authenticated
  USING (
    is_published = true
    AND EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = experiences.profile_id AND p.is_published = true
    )
  );

DROP POLICY IF EXISTS "experiences_admin_read" ON public.experiences;
CREATE POLICY "experiences_admin_read"
  ON public.experiences FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "experiences_admin_insert" ON public.experiences;
CREATE POLICY "experiences_admin_insert"
  ON public.experiences FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "experiences_admin_update" ON public.experiences;
CREATE POLICY "experiences_admin_update"
  ON public.experiences FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "experiences_admin_delete" ON public.experiences;
CREATE POLICY "experiences_admin_delete"
  ON public.experiences FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ---- educations ----
DROP POLICY IF EXISTS "educations_public_read" ON public.educations;
CREATE POLICY "educations_public_read"
  ON public.educations FOR SELECT
  TO anon, authenticated
  USING (
    is_published = true
    AND EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = educations.profile_id AND p.is_published = true
    )
  );

DROP POLICY IF EXISTS "educations_admin_read" ON public.educations;
CREATE POLICY "educations_admin_read"
  ON public.educations FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "educations_admin_insert" ON public.educations;
CREATE POLICY "educations_admin_insert"
  ON public.educations FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "educations_admin_update" ON public.educations;
CREATE POLICY "educations_admin_update"
  ON public.educations FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "educations_admin_delete" ON public.educations;
CREATE POLICY "educations_admin_delete"
  ON public.educations FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ---- certifications ----
DROP POLICY IF EXISTS "certifications_public_read" ON public.certifications;
CREATE POLICY "certifications_public_read"
  ON public.certifications FOR SELECT
  TO anon, authenticated
  USING (
    is_published = true
    AND EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = certifications.profile_id AND p.is_published = true
    )
  );

DROP POLICY IF EXISTS "certifications_admin_read" ON public.certifications;
CREATE POLICY "certifications_admin_read"
  ON public.certifications FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "certifications_admin_insert" ON public.certifications;
CREATE POLICY "certifications_admin_insert"
  ON public.certifications FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "certifications_admin_update" ON public.certifications;
CREATE POLICY "certifications_admin_update"
  ON public.certifications FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "certifications_admin_delete" ON public.certifications;
CREATE POLICY "certifications_admin_delete"
  ON public.certifications FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ---- skills ----
DROP POLICY IF EXISTS "skills_public_read" ON public.skills;
CREATE POLICY "skills_public_read"
  ON public.skills FOR SELECT
  TO anon, authenticated
  USING (
    is_published = true
    AND EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = skills.profile_id AND p.is_published = true
    )
  );

DROP POLICY IF EXISTS "skills_admin_read" ON public.skills;
CREATE POLICY "skills_admin_read"
  ON public.skills FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "skills_admin_insert" ON public.skills;
CREATE POLICY "skills_admin_insert"
  ON public.skills FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "skills_admin_update" ON public.skills;
CREATE POLICY "skills_admin_update"
  ON public.skills FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "skills_admin_delete" ON public.skills;
CREATE POLICY "skills_admin_delete"
  ON public.skills FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ---- projects ----
DROP POLICY IF EXISTS "projects_public_read" ON public.projects;
CREATE POLICY "projects_public_read"
  ON public.projects FOR SELECT
  TO anon, authenticated
  USING (
    is_published = true
    AND EXISTS (
      SELECT 1 FROM public.profiles p
      WHERE p.id = projects.profile_id AND p.is_published = true
    )
  );

DROP POLICY IF EXISTS "projects_admin_read" ON public.projects;
CREATE POLICY "projects_admin_read"
  ON public.projects FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "projects_admin_insert" ON public.projects;
CREATE POLICY "projects_admin_insert"
  ON public.projects FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "projects_admin_update" ON public.projects;
CREATE POLICY "projects_admin_update"
  ON public.projects FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "projects_admin_delete" ON public.projects;
CREATE POLICY "projects_admin_delete"
  ON public.projects FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ---- experience_skills ----
DROP POLICY IF EXISTS "experience_skills_public_read" ON public.experience_skills;
CREATE POLICY "experience_skills_public_read"
  ON public.experience_skills FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.experiences e
      WHERE e.id = experience_skills.experience_id AND e.is_published = true
    )
    AND EXISTS (
      SELECT 1 FROM public.skills s
      WHERE s.id = experience_skills.skill_id AND s.is_published = true
    )
  );

DROP POLICY IF EXISTS "experience_skills_admin_read" ON public.experience_skills;
CREATE POLICY "experience_skills_admin_read"
  ON public.experience_skills FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "experience_skills_admin_insert" ON public.experience_skills;
CREATE POLICY "experience_skills_admin_insert"
  ON public.experience_skills FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "experience_skills_admin_update" ON public.experience_skills;
CREATE POLICY "experience_skills_admin_update"
  ON public.experience_skills FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "experience_skills_admin_delete" ON public.experience_skills;
CREATE POLICY "experience_skills_admin_delete"
  ON public.experience_skills FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ---- project_skills ----
DROP POLICY IF EXISTS "project_skills_public_read" ON public.project_skills;
CREATE POLICY "project_skills_public_read"
  ON public.project_skills FOR SELECT
  TO anon, authenticated
  USING (
    EXISTS (
      SELECT 1 FROM public.projects pr
      WHERE pr.id = project_skills.project_id AND pr.is_published = true
    )
    AND EXISTS (
      SELECT 1 FROM public.skills s
      WHERE s.id = project_skills.skill_id AND s.is_published = true
    )
  );

DROP POLICY IF EXISTS "project_skills_admin_read" ON public.project_skills;
CREATE POLICY "project_skills_admin_read"
  ON public.project_skills FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "project_skills_admin_insert" ON public.project_skills;
CREATE POLICY "project_skills_admin_insert"
  ON public.project_skills FOR INSERT
  TO authenticated
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "project_skills_admin_update" ON public.project_skills;
CREATE POLICY "project_skills_admin_update"
  ON public.project_skills FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "project_skills_admin_delete" ON public.project_skills;
CREATE POLICY "project_skills_admin_delete"
  ON public.project_skills FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ---- contact_messages ----
-- Note : côté visiteur (anon), ne pas chaîner .select() après .insert()
-- car seuls les administrateurs ont le droit de lecture (SELECT).
DROP POLICY IF EXISTS "contact_messages_public_insert" ON public.contact_messages;
CREATE POLICY "contact_messages_public_insert"
  ON public.contact_messages FOR INSERT
  TO anon, authenticated
  WITH CHECK (status = 'new');

DROP POLICY IF EXISTS "contact_messages_admin_read" ON public.contact_messages;
CREATE POLICY "contact_messages_admin_read"
  ON public.contact_messages FOR SELECT
  TO authenticated
  USING (public.is_admin());

DROP POLICY IF EXISTS "contact_messages_admin_update" ON public.contact_messages;
CREATE POLICY "contact_messages_admin_update"
  ON public.contact_messages FOR UPDATE
  TO authenticated
  USING (public.is_admin())
  WITH CHECK (public.is_admin());

DROP POLICY IF EXISTS "contact_messages_admin_delete" ON public.contact_messages;
CREATE POLICY "contact_messages_admin_delete"
  ON public.contact_messages FOR DELETE
  TO authenticated
  USING (public.is_admin());

-- ============================================================================
-- 15. PROCÉDURE DE CONFIGURATION ADMINISTRATEUR (APRÈS EXÉCUTION DU SCHÉMA)
-- 1. Dans Supabase Dashboard > Authentication > Sign In / Up :
--    désactivez les inscriptions publiques ("Allow new users to sign up").
-- 2. Créez votre compte administrateur dans Authentication > Users.
-- 3. Attribuez explicitement le rôle admin dans app_metadata via le SQL Editor :
--
-- UPDATE auth.users
-- SET raw_app_meta_data = COALESCE(raw_app_meta_data, '{}'::jsonb) || '{"role": "admin"}'::jsonb
-- WHERE email = 'yvesdiomande674@gmail.com';
--
-- 4. Si vous étiez déjà connecté, déconnectez-vous puis reconnectez-vous afin
--    que le JWT contienne le champ app_metadata.role = 'admin' avant de créer
--    le premier profil dans public.profiles.
-- ============================================================================
