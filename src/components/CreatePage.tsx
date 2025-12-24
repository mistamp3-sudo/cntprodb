import React, { useState } from 'react';
import { Upload, Camera, Film, Image, FileText, Video, Music, Palette, Settings, Save, Eye, Share2 } from 'lucide-react';

export default function CreatePage() {
  const [activeContentType, setActiveContentType] = useState('video');
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [tags, setTags] = useState<string[]>([]);
  const [newTag, setNewTag] = useState('');

  const contentTypes = [
    { id: 'video', label: 'Video Content', icon: Video, description: 'Upload films, trailers, or video content' },
    { id: 'image', label: 'Image Portfolio', icon: Image, description: 'Showcase photography or production stills' },
    { id: 'audio', label: 'Audio Content', icon: Music, description: 'Share soundtracks, sound design, or music' },
    { id: 'document', label: 'Scripts & Documents', icon: FileText, description: 'Upload scripts, treatments, or documents' },
  ];

  const addTag = () => {
    if (newTag.trim() && !tags.includes(newTag.trim())) {
      setTags([...tags, newTag.trim()]);
      setNewTag('');
    }
  };

  const removeTag = (tagToRemove: string) => {
    setTags(tags.filter(tag => tag !== tagToRemove));
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <h1 className="text-3xl font-bold text-gray-900">Create Content</h1>
          <p className="text-gray-600 mt-2">Share your work with the entertainment community</p>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Content Type Selection */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h2 className="text-lg font-semibold text-gray-900 mb-4">Content Type</h2>
              <div className="space-y-3">
                {contentTypes.map((type) => {
                  const Icon = type.icon;
                  return (
                    <button
                      key={type.id}
                      onClick={() => setActiveContentType(type.id)}
                      className={`w-full p-4 rounded-xl border-2 text-left transition-all ${
                        activeContentType === type.id
                          ? 'border-purple-500 bg-purple-50'
                          : 'border-gray-200 hover:border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-start space-x-3">
                        <Icon className={`h-5 w-5 mt-0.5 ${
                          activeContentType === type.id ? 'text-purple-600' : 'text-gray-600'
                        }`} />
                        <div>
                          <div className={`font-medium ${
                            activeContentType === type.id ? 'text-purple-900' : 'text-gray-900'
                          }`}>
                            {type.label}
                          </div>
                          <div className="text-sm text-gray-500 mt-1">
                            {type.description}
                          </div>
                        </div>
                      </div>
                    </button>
                  );
                })}
              </div>

              {/* Upload Stats */}
              <div className="mt-6 p-4 bg-gray-50 rounded-xl">
                <h3 className="font-medium text-gray-900 mb-3">Your Stats</h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Uploads</span>
                    <span className="font-medium">24</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Total Views</span>
                    <span className="font-medium">156K</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Avg. Rating</span>
                    <span className="font-medium">4.7/5</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Upload Form */}
          <div className="lg:col-span-2">
            <div className="bg-white rounded-2xl shadow-lg p-6">
              {/* Upload Area */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Upload File
                </label>
                <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center hover:border-purple-400 transition-colors">
                  <div className="mb-4">
                    <Upload className="h-12 w-12 text-gray-400 mx-auto" />
                  </div>
                  <div className="mb-2">
                    <span className="text-lg font-medium text-gray-900">
                      Drop your files here, or 
                    </span>
                    <button className="text-purple-600 hover:text-purple-700 font-medium ml-1">
                      browse
                    </button>
                  </div>
                  <p className="text-sm text-gray-500">
                    {activeContentType === 'video' && 'Supports MP4, MOV, AVI up to 2GB'}
                    {activeContentType === 'image' && 'Supports JPG, PNG, WEBP up to 10MB'}
                    {activeContentType === 'audio' && 'Supports MP3, WAV, FLAC up to 100MB'}
                    {activeContentType === 'document' && 'Supports PDF, DOC, TXT up to 25MB'}
                  </p>
                </div>
              </div>

              {/* Title */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Title *
                </label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Enter a compelling title for your content"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                />
              </div>

              {/* Description */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Description *
                </label>
                <textarea
                  rows={4}
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  placeholder="Describe your content, creative process, or behind-the-scenes details"
                  className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:ring-2 focus:ring-purple-500 focus:border-transparent resize-none"
                />
              </div>

              {/* Tags */}
              <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Tags
                </label>
                <div className="flex flex-wrap gap-2 mb-3">
                  {tags.map((tag, index) => (
                    <span key={index} className="bg-purple-100 text-purple-700 px-3 py-1 rounded-full text-sm font-medium flex items-center">
                      {tag}
                      <button
                        onClick={() => removeTag(tag)}
                        className="ml-2 text-purple-500 hover:text-purple-700"
                      >
                        ×
                      </button>
                    </span>
                  ))}
                </div>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={newTag}
                    onChange={(e) => setNewTag(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && addTag()}
                    placeholder="Add tags (e.g., film-noir, cinematography, independent)"
                    className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent"
                  />
                  <button
                    onClick={addTag}
                    className="px-4 py-2 bg-purple-600 text-white rounded-lg font-medium hover:bg-purple-700 transition-colors"
                  >
                    Add
                  </button>
                </div>
              </div>

              {/* Advanced Settings */}
              <div className="mb-6">
                <button className="flex items-center space-x-2 text-gray-700 hover:text-purple-600 font-medium">
                  <Settings className="h-4 w-4" />
                  <span>Advanced Settings</span>
                </button>
              </div>

              {/* Privacy & Visibility */}
              <div className="mb-6 p-4 bg-gray-50 rounded-xl">
                <h3 className="font-medium text-gray-900 mb-3">Privacy & Visibility</h3>
                <div className="space-y-3">
                  <label className="flex items-center">
                    <input type="radio" name="visibility" value="public" className="mr-3" defaultChecked />
                    <div>
                      <div className="font-medium">Public</div>
                      <div className="text-sm text-gray-500">Visible to everyone on CNTPRO</div>
                    </div>
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="visibility" value="connections" className="mr-3" />
                    <div>
                      <div className="font-medium">Connections Only</div>
                      <div className="text-sm text-gray-500">Only your connections can view</div>
                    </div>
                  </label>
                  <label className="flex items-center">
                    <input type="radio" name="visibility" value="private" className="mr-3" />
                    <div>
                      <div className="font-medium">Private</div>
                      <div className="text-sm text-gray-500">Only you can view (draft mode)</div>
                    </div>
                  </label>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3">
                <button className="flex-1 bg-gradient-to-r from-purple-600 to-purple-700 text-white py-3 px-6 rounded-xl font-semibold hover:shadow-lg transition-all duration-200 flex items-center justify-center space-x-2">
                  <Upload className="h-4 w-4" />
                  <span>Publish Content</span>
                </button>
                <button className="flex items-center justify-center space-x-2 bg-gray-100 text-gray-700 py-3 px-6 rounded-xl font-medium hover:bg-gray-200 transition-colors">
                  <Save className="h-4 w-4" />
                  <span>Save Draft</span>
                </button>
                <button className="flex items-center justify-center space-x-2 bg-gray-100 text-gray-700 py-3 px-6 rounded-xl font-medium hover:bg-gray-200 transition-colors">
                  <Eye className="h-4 w-4" />
                  <span>Preview</span>
                </button>
              </div>

              {/* Upload Tips */}
              <div className="mt-6 p-4 bg-blue-50 rounded-xl">
                <h3 className="font-medium text-blue-900 mb-2">Tips for Better Engagement</h3>
                <ul className="text-sm text-blue-800 space-y-1">
                  <li>• Use compelling titles that describe your creative vision</li>
                  <li>• Add detailed descriptions to provide context</li>
                  <li>• Tag relevant skills, genres, and techniques</li>
                  <li>• Include behind-the-scenes details for authenticity</li>
                  <li>• Engage with comments to build your community</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}