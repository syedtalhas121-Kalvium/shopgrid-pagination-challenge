const express = require('express');
const { PrismaClient } = require('@prisma/client');

const router = express.Router();
const prisma = new PrismaClient();

const DEFAULT_PAGE = 1;
const DEFAULT_LIMIT = 20;
const MAX_LIMIT = 100;

function parseInteger(value, fallback) {
  if (value === undefined || value === null || Array.isArray(value)) {
    return fallback;
  }

  const text = String(value).trim();
  if (!/^-?\d+$/.test(text)) {
    return fallback;
  }

  const parsed = Number(text);
  return Number.isSafeInteger(parsed) ? parsed : fallback;
}

// GET /api/products
// Returns one page of products together with the metadata needed by clients
// to navigate safely through every boundary.
router.get('/products', async (req, res) => {
  const rawPage = parseInteger(req.query.page, DEFAULT_PAGE);
  const rawLimit = parseInteger(req.query.limit, DEFAULT_LIMIT);
  const page = Math.max(rawPage, 1);
  const limit = Math.min(Math.max(rawLimit, 1), MAX_LIMIT);
  const skip = (page - 1) * limit;

  try {
    const [products, total] = await Promise.all([
      prisma.product.findMany({
        skip,
        take: limit,
        orderBy: { createdAt: 'desc' },
      }),
      prisma.product.count(),
    ]);

    const totalPages = Math.ceil(total / limit);

    console.log(`[ShopGrid] Returned page ${page} with ${products.length} products`);

    res.json({
      data: products,
      pagination: {
        currentPage: page,
        limit,
        total,
        totalPages,
        hasNextPage: page < totalPages,
        hasPrevPage: page > 1,
      },
    });
  } catch (error) {
    console.error('[ShopGrid] Error fetching products:', error);
    res.status(500).json({ error: 'Failed to fetch products' });
  }
});

module.exports = router;
