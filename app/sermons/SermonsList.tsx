'use client'

import Image from 'next/image'
import { useMemo, useState } from 'react'
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Play } from 'lucide-react'

export type SermonItem = {
  _id: string
  title: string
  preacher?: string
  date?: string
  category?: string
  description?: string
  youtubeUrl?: string
  thumbnail?: { asset?: { url?: string } }
}

export default function SermonsList({ sermons }: { sermons: SermonItem[] }) {
  const [category, setCategory] = useState('All')
  const categories = useMemo(
    () => ['All', ...Array.from(new Set(sermons.map((sermon) => sermon.category).filter(Boolean)))],
    [sermons],
  )
  const filteredSermons = category === 'All' ? sermons : sermons.filter((sermon) => sermon.category === category)

  const formatDate = (dateString?: string) => {
    if (!dateString) {
      return ''
    }

    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    })
  }

  return (
    <>
      <div className="mb-8 flex flex-wrap justify-center gap-3">
        {categories.map((item) => (
          <Button
            key={item}
            type="button"
            variant={category === item ? 'default' : 'outline'}
            onClick={() => setCategory(item || 'All')}
            className={category === item ? 'bg-red-600 hover:bg-red-700' : ''}
          >
            {item}
          </Button>
        ))}
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {filteredSermons.map((sermon) => (
          <Card key={sermon._id} className="overflow-hidden shadow-md hover:shadow-lg transition-shadow">
            <div className="relative h-48 bg-gray-100">
              <Image
                src={sermon.thumbnail?.asset?.url || '/placeholder.jpg'}
                alt={sermon.title}
                fill
                className="object-cover"
              />
            </div>
            <CardHeader>
              <CardTitle className="text-lg font-semibold">{sermon.title}</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <p className="text-sm text-gray-600">
                Preacher: <strong>{sermon.preacher || 'Prophets Adenuga Twins'}</strong>
              </p>
              {sermon.date && <p className="text-sm text-gray-600">Date: {formatDate(sermon.date)}</p>}
              {sermon.category && <p className="text-sm text-gray-600">Category: {sermon.category}</p>}
              {sermon.description && <p className="text-sm text-gray-700">{sermon.description}</p>}
              {sermon.youtubeUrl && (
                <Button asChild className="bg-red-600 hover:bg-red-700">
                  <a href={sermon.youtubeUrl} target="_blank" rel="noopener noreferrer">
                    <Play className="mr-2 h-5 w-5" />
                    Watch Now
                  </a>
                </Button>
              )}
            </CardContent>
          </Card>
        ))}
      </div>
    </>
  )
}
