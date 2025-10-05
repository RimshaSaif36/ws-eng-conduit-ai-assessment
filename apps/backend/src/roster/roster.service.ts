import { Injectable } from '@nestjs/common';
import { EntityManager } from '@mikro-orm/core';
import { InjectEntityManager } from '@mikro-orm/nestjs';

@Injectable()
export class RosterService {
  constructor(private readonly em: EntityManager) {}

  async getRoster() {
    // TODO: adjust table/column names if schema differs
    const sql = `
      SELECT 
        u.id,
        u.username,
        u.slug,
        COUNT(DISTINCT a.id) AS articles_count,
        COALESCE(SUM(fav_counts.favorite_count), 0) AS favorites_received,
        MIN(a.created_at) AS first_article_at
      FROM users u
      LEFT JOIN articles a ON a.author_id = u.id
      LEFT JOIN (
        SELECT article_id, COUNT(*) AS favorite_count 
        FROM favorites 
        GROUP BY article_id
      ) fav_counts ON fav_counts.article_id = a.id
      GROUP BY u.id, u.username, u.slug
      ORDER BY favorites_received DESC, articles_count DESC;
    `;

    const rows = await this.em.getConnection().execute(sql);

    return rows.map((r: any) => ({
      username: r.username,
      slug: r.slug,
      articlesCount: Number(r.articles_count ?? 0),
      favoritesReceived: Number(r.favorites_received ?? 0),
      firstArticleAt: r.first_article_at
        ? new Date(r.first_article_at).toISOString()
        : null,
    }));
  }
}
