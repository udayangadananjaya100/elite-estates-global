import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/prisma'

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url)
    const category = searchParams.get('category')
    const search = searchParams.get('search')
    const limit = parseInt(searchParams.get('limit') || '10')
    const offset = parseInt(searchParams.get('offset') || '0')

    const where: any = {
      published: true
    }

    if (category && category !== 'All') {
      where.category = category
    }

    if (search) {
      where.OR = [
        { title: { contains: search, mode: 'insensitive' } },
        { excerpt: { contains: search, mode: 'insensitive' } },
        { content: { contains: search, mode: 'insensitive' } }
      ]
    }

    const posts = await prisma.blogPost.findMany({
      where,
      orderBy: [
        { featured: 'desc' },
        { publishedAt: 'desc' }
      ],
      take: limit,
      skip: offset,
      select: {
        id: true,
        title: true,
        excerpt: true,
        image: true,
        author: true,
        publishedAt: true,
        readTime: true,
        category: true,
        slug: true,
        featured: true
      }
    })

    const total = await prisma.blogPost.count({ where })

    return NextResponse.json(posts)
  } catch (error) {
    console.error('Error fetching blog posts:', error)
    return NextResponse.json(
      { error: 'Failed to fetch blog posts' },
      { status: 500 }
    )
  }
}

// For development: Allow creating new blog posts
export async function POST(request: NextRequest) {
  try {
    const body = await request.json()
    
    const {
      title,
      excerpt,
      content,
      image,
      author,
      category,
      readTime,
      featured = false
    } = body

    if (!title || !excerpt || !content || !author || !category) {
      return NextResponse.json(
        { error: 'Missing required fields' },
        { status: 400 }
      )
    }

    // Generate slug from title
    const slug = title
      .toLowerCase()
      .replace(/[^\w\s-]/g, '')
      .replace(/\s+/g, '-')
      .trim()

    const post = await prisma.blogPost.create({
      data: {
        title,
        excerpt,
        content,
        image,
        author,
        category,
        readTime,
        slug,
        featured,
        published: true,
        publishedAt: new Date()
      }
    })

    return NextResponse.json(post, { status: 201 })
  } catch (error) {
    console.error('Error creating blog post:', error)
    return NextResponse.json(
      { error: 'Failed to create blog post' },
      { status: 500 }
    )
  }
}