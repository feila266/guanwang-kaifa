/** pages 表的行类型 */
export interface PageRow {
  id: number;
  slug: string;
  title: string;
  title_en: string;
  description: string;
  description_en: string;
  keywords: string;
  og_image: string;
  content: string;
  content_en: string;
  is_published: number;
  created_at: string;
  updated_at: string;
}
