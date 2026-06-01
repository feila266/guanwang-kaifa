import Database from "better-sqlite3";
import path from "path";

/* ---------- 单例 ---------- */

const DB_PATH = path.join(process.cwd(), "data.db");

let _db: Database.Database | null = null;
let _initialized = false;

/**
 * 获取 better-sqlite3 实例（同步、单例）
 * WAL 模式：适合 VPS 上宝塔 Node项目管理器的并发读写场景
 *
 * better-sqlite3 会在 process.cwd()/data.db 自动创建文件，
 * 首次连接后自动执行 initDb() 建表。
 */
export function getDb(): Database.Database {
  if (_db) return _db;

  const db = new Database(DB_PATH);

  // WAL 模式 —— 读写并发性能最佳
  db.pragma("journal_mode = WAL");
  // NORMAL 在性能与持久性之间取得平衡
  db.pragma("synchronous = NORMAL");
  // 开启外键约束
  db.pragma("foreign_keys = ON");

  _db = db;

  // 首次连接自动建表（幂等，表已存在则跳过）
  if (!_initialized) {
    initDb();
    _initialized = true;
  }

  return _db;
}

/* ---------- 初始化 ---------- */

/**
 * 建表 —— 仅在表不存在时生效
 * 首次部署或升级时调用一次即可
 */
export function initDb(): void {
  const db = getDb();

  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      email      TEXT    UNIQUE NOT NULL,
      password   TEXT    NOT NULL,
      name       TEXT    NOT NULL,
      role       TEXT    DEFAULT 'ADMIN',
      created_at TEXT    DEFAULT (datetime('now','localtime')),
      updated_at TEXT    DEFAULT (datetime('now','localtime'))
    );

    CREATE TABLE IF NOT EXISTS articles (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      title        TEXT    NOT NULL,
      slug         TEXT    UNIQUE NOT NULL,
      summary      TEXT    NOT NULL,
      content      TEXT    NOT NULL,
      category     TEXT    NOT NULL,
      cover_image  TEXT,
      status       TEXT    DEFAULT 'draft',
      author_id    INTEGER,
      created_at   TEXT    DEFAULT (datetime('now','localtime')),
      updated_at   TEXT    DEFAULT (datetime('now','localtime')),
      FOREIGN KEY (author_id) REFERENCES users(id)
    );

    CREATE TABLE IF NOT EXISTS services (
      id            INTEGER PRIMARY KEY AUTOINCREMENT,
      name          TEXT    NOT NULL,
      slug          TEXT    UNIQUE NOT NULL,
      category      TEXT    NOT NULL,
      description   TEXT    NOT NULL,
      features      TEXT    NOT NULL,
      process_steps TEXT    NOT NULL,
      industries    TEXT    NOT NULL,
      sort_order    INTEGER DEFAULT 0,
      status        TEXT    DEFAULT 'published',
      created_at    TEXT    DEFAULT (datetime('now','localtime')),
      updated_at    TEXT    DEFAULT (datetime('now','localtime'))
    );

    CREATE TABLE IF NOT EXISTS cases (
      id           INTEGER PRIMARY KEY AUTOINCREMENT,
      title        TEXT    NOT NULL,
      slug         TEXT    UNIQUE NOT NULL,
      industry     TEXT    NOT NULL,
      period       TEXT    NOT NULL,
      location     TEXT    NOT NULL,
      background   TEXT    NOT NULL,
      pain_points  TEXT    NOT NULL,
      services     TEXT    NOT NULL,
      results      TEXT    NOT NULL,
      evaluation   TEXT    NOT NULL,
      sort_order   INTEGER DEFAULT 0,
      status       TEXT    DEFAULT 'published',
      created_at   TEXT    DEFAULT (datetime('now','localtime')),
      updated_at   TEXT    DEFAULT (datetime('now','localtime'))
    );

    CREATE TABLE IF NOT EXISTS jobs (
      id              INTEGER PRIMARY KEY AUTOINCREMENT,
      title           TEXT    NOT NULL,
      department      TEXT    NOT NULL,
      location        TEXT    NOT NULL,
      type            TEXT    DEFAULT '全职',
      salary          TEXT,
      description     TEXT    NOT NULL,
      responsibilities TEXT   NOT NULL,
      requirements    TEXT    NOT NULL,
      sort_order      INTEGER DEFAULT 0,
      status          TEXT    DEFAULT 'published',
      created_at      TEXT    DEFAULT (datetime('now','localtime')),
      updated_at      TEXT    DEFAULT (datetime('now','localtime'))
    );

    CREATE TABLE IF NOT EXISTS contacts (
      id         INTEGER PRIMARY KEY AUTOINCREMENT,
      name       TEXT    NOT NULL,
      company    TEXT,
      email      TEXT    NOT NULL,
      phone      TEXT,
      service    TEXT,
      message    TEXT    NOT NULL,
      source     TEXT,
      status     TEXT    DEFAULT 'new',
      created_at TEXT    DEFAULT (datetime('now','localtime'))
    );

    CREATE TABLE IF NOT EXISTS pages (
      id             INTEGER PRIMARY KEY AUTOINCREMENT,
      slug           TEXT    NOT NULL UNIQUE,
      title          TEXT    NOT NULL DEFAULT '',
      title_en       TEXT    NOT NULL DEFAULT '',
      description    TEXT    NOT NULL DEFAULT '',
      description_en TEXT    NOT NULL DEFAULT '',
      keywords       TEXT    NOT NULL DEFAULT '',
      og_image       TEXT    NOT NULL DEFAULT '',
      content        TEXT    NOT NULL DEFAULT '',
      content_en     TEXT    NOT NULL DEFAULT '',
      is_published   INTEGER NOT NULL DEFAULT 1,
      created_at     TEXT    DEFAULT (datetime('now','localtime')),
      updated_at     TEXT    DEFAULT (datetime('now','localtime'))
    );

    CREATE INDEX IF NOT EXISTS idx_pages_slug       ON pages(slug);
    CREATE INDEX IF NOT EXISTS idx_pages_published  ON pages(is_published);
    CREATE INDEX IF NOT EXISTS idx_articles_slug    ON articles(slug);
    CREATE INDEX IF NOT EXISTS idx_articles_status  ON articles(status);
    CREATE INDEX IF NOT EXISTS idx_services_slug    ON services(slug);
    CREATE INDEX IF NOT EXISTS idx_cases_slug       ON cases(slug);
    CREATE INDEX IF NOT EXISTS idx_jobs_status      ON jobs(status);
  `);
}

/* ---------- 通用查询 ---------- */

export function queryAll<T>(sql: string, params?: unknown[]): T[] {
  const db = getDb();
  return db.prepare(sql).all(...(params ?? [])) as T[];
}

export function queryOne<T>(sql: string, params?: unknown[]): T | null {
  const db = getDb();
  return (db.prepare(sql).get(...(params ?? [])) as T) ?? null;
}

/**
 * 执行 INSERT / UPDATE / DELETE
 * 返回 { changes, lastInsertRowid }
 */
export function run(
  sql: string,
  params?: unknown[]
): { changes: number; lastInsertRowid: number } {
  const db = getDb();
  const result = db.prepare(sql).run(...(params ?? []));
  return { changes: result.changes, lastInsertRowid: Number(result.lastInsertRowid) };
}

/**
 * 在事务中执行多条 SQL（任一失败自动回滚）
 */
export function transaction<T>(fn: () => T): T {
  const db = getDb();
  return db.transaction(fn)();
}
