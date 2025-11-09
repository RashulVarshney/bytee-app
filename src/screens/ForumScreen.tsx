import React, { useState } from 'react';
import { View, Text, ScrollView, StyleSheet, TouchableOpacity, TextInput } from 'react-native';
import { 
  ArrowUp, 
  ArrowDown, 
  MessageSquare, 
  Bookmark, 
  Share2, 
  TrendingUp, 
  Clock, 
  Award, 
  Plus,
  Coffee
} from 'lucide-react-native';
import { ForumPost, ForumCategory } from '../types';


const mockPosts: ForumPost[] = [
  {
    id: 1,
    title: "How do I balance leetcode practice with college assignments?",
    author: "techEnthusiast",
    avatar: "TE",
    category: "Career Advice",
    upvotes: 234,
    comments: 56,
    time: "3h ago",
    content: "I'm a CS sophomore struggling to find time for both. Any tips from seniors who've been through this?",
    fullContent: "I'm currently in my second year of Computer Science and I'm finding it really challenging to balance my college assignments with leetcode practice. I know leetcode is important for placements, but my academic workload is also quite heavy.\n\nMy typical day: I have classes from 9 AM to 4 PM, then assignments and projects take up most of my evening. By the time I'm done, I'm too tired to focus on leetcode problems.\n\nI've tried waking up early (5 AM) but I end up being sleepy during lectures. I've also tried doing leetcode on weekends, but that's when most group projects and lab work pile up.\n\nFor those who've been through this and successfully managed both - what worked for you? Any specific strategies or time management tips?",
    tags: ["leetcode", "time-management", "placements"],
    isPinned: false
  },
  {
    id: 2,
    title: "Best free resources to learn System Design for interviews",
    author: "codingNinja99",
    avatar: "CN",
    category: "Upskilling",
    upvotes: 512,
    comments: 89,
    time: "5h ago",
    content: "Placement season is around the corner. Can anyone share good free resources for learning system design?",
    fullContent: "Placement season is around the corner and I'm realizing that system design is a crucial part of technical interviews, especially for senior positions and top companies.\n\nI've been focusing mainly on DSA so far, but I know system design is equally important. The problem is, most good system design courses are pretty expensive and I'm on a tight budget.\n\nI've heard about Gaurav Sen's YouTube channel and System Design Primer on GitHub. Are these enough? What other free resources would you recommend?\n\nAlso, any tips on how to practice system design when you don't have much real-world experience? Should I just watch videos or is there a more hands-on approach?\n\nWould really appreciate if seniors could share what resources they used and found helpful!",
    tags: ["system-design", "interviews", "resources"],
    isPinned: true
  },
  {
    id: 3,
    title: "Failed my Data Structures exam. How to bounce back?",
    author: "struggling_student",
    avatar: "SS",
    category: "Academics",
    upvotes: 178,
    comments: 67,
    time: "7h ago",
    content: "Really demotivated after failing DSA mid-term. Looking for advice on how to improve and study better.",
    fullContent: "I just got my Data Structures mid-term results back and I failed. Got 28/100. I'm feeling really demotivated and questioning whether I'm cut out for CS.\n\nI thought I had studied well - I went through all the lecture slides, watched YouTube tutorials, and even solved some practice problems. But during the exam, I just blanked out. The questions seemed much harder than what we practiced.\n\nThis is my first major failure in college and I don't know how to bounce back. My CGPA has taken a hit and I'm worried about how this will affect my placements.\n\nFor those who've been in similar situations - how did you recover? Should I talk to my professor? How can I make sure this doesn't happen in the finals?\n\nAny advice on better study techniques for DSA would be really helpful. I clearly need to change my approach.",
    tags: ["data-structures", "study-tips", "motivation"],
    isPinned: false
  },
  {
    id: 4,
    title: "Should I do a summer internship or work on personal projects?",
    author: "confusedJunior",
    avatar: "CJ",
    category: "Career Advice",
    upvotes: 423,
    comments: 134,
    time: "1d ago",
    content: "I have offers for a paid internship but also want to build my portfolio. What would help more for placements?",
    fullContent: "I'm in a bit of a dilemma and would love some advice from seniors or anyone who's been through placement season.\n\nI have two internship offers for this summer:\n1. A paid internship at a startup (₹15k/month) - they're offering good mentorship and real project work\n2. An unpaid internship at a mid-size company - bigger brand name but mostly grunt work\n\nAlternatively, I've been thinking about skipping internships altogether and spending the summer building 2-3 solid personal projects for my portfolio. I have some interesting ideas around ML and web development.\n\nHere's my situation:\n- I'm in second year, so this isn't my final summer\n- My CGPA is decent (8.2)\n- I have basic projects but nothing that really stands out\n- I need some income, so the paid internship is tempting\n\nWhat would be more valuable for placements - an internship experience or a strong portfolio of personal projects? Or should I try to do both (though that seems really tough)?\n\nWould love to hear different perspectives!",
    tags: ["internship", "projects", "career"],
    isPinned: false
  },
  {
    id: 5,
    title: "Complete roadmap: From zero to getting placed as SDE",
    author: "placedSenior",
    avatar: "PS",
    category: "Career Advice",
    upvotes: 891,
    comments: 203,
    time: "2d ago",
    content: "Just got placed at a FAANG company. Here's everything I did from first year to final placement.",
    fullContent: "Hey everyone! I just got placed at a FAANG company with a package of 45 LPA and wanted to share my complete journey. This is going to be long, but I hope it helps!\n\n**First Year:**\n- Focused on building strong programming fundamentals (C++/Java)\n- Maintained a good CGPA (8.5+)\n- Started with basic web development projects\n- Joined the coding club at college\n\n**Second Year:**\n- Started leetcode (solved ~200 easy/medium problems)\n- Did a summer internship at a startup\n- Built 2 full-stack projects\n- Participated in hackathons\n- CGPA: 8.7\n\n**Third Year:**\n- Intensive leetcode practice (total ~500 problems)\n- Started learning system design\n- Did an internship at a mid-size company\n- Contributed to open source\n- Started preparing for aptitude tests\n\n**Final Year (Placement Prep):**\n- Solved 150+ more leetcode problems (total ~650)\n- Deep dive into system design\n- Mock interviews with friends\n- Revised all projects thoroughly\n- Practiced company-specific questions\n\n**Key Takeaways:**\n1. Consistency > Intensity\n2. Projects matter more than you think\n3. Communication skills are crucial\n4. Don't neglect aptitude and puzzles\n5. Network with seniors\n\nHappy to answer any questions in the comments!",
    tags: ["roadmap", "sde", "placements", "success-story"],
    isPinned: true
  }
];

const trendingTopics = [
  { name: "Placement Season 2025", posts: 1234 },
  { name: "DSA Practice", posts: 892 },
  { name: "Remote Internships", posts: 567 },
  { name: "Open Source", posts: 445 },
  { name: "Resume Tips", posts: 389 }
];

interface ForumScreenProps {
  onNavigate: (screen: Screen) => void;
}

export const ForumScreen: React.FC<ForumScreenProps> = ({ onNavigate }) => {
  const [posts, setPosts] = useState(mockPosts);
  const [selectedCategory, setSelectedCategory] = useState<ForumCategory | 'all'>('all');
  const [selectedPost, setSelectedPost] = useState<ForumPost | null>(null);
  const [showStats, setShowStats] = useState(false);

  const handleVote = (postId: number, direction: 'up' | 'down') => {
    setPosts(posts.map(post => 
      post.id === postId 
        ? { ...post, upvotes: direction === 'up' ? post.upvotes + 1 : post.upvotes - 1 }
        : post
    ));
  };

  const filteredPosts = selectedCategory === 'all' 
    ? posts 
    : posts.filter(post => post.category === selectedCategory);

  const pinnedPosts = filteredPosts.filter(post => post.isPinned);
  const regularPosts = filteredPosts.filter(post => !post.isPinned);

  if (selectedPost) {
    return (
      <PostDetailScreen 
        post={selectedPost} 
        onBack={() => setSelectedPost(null)}
        onVote={handleVote}
      />
    );
  }

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.header}>
        <View style={styles.headerTop}>
          <View style={styles.logoContainer}>
            <Coffee color="#F97316" size={24} />
            <View>
              <Text style={styles.logoText}>bytee Forum</Text>
              <Text style={styles.logoSubtext}>College Community</Text>
            </View>
          </View>
          <TouchableOpacity 
            style={styles.statsButton}
            onPress={() => setShowStats(!showStats)}
          >
            <TrendingUp color="#3B82F6" size={20} />
          </TouchableOpacity>
        </View>

        {/* Stats Panel (Collapsible) */}
        {showStats && (
          <View style={styles.statsPanel}>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>47.2K</Text>
              <Text style={styles.statLabel}>Members</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={[styles.statNumber, styles.statNumberGreen]}>1.2K</Text>
              <Text style={styles.statLabel}>Online</Text>
            </View>
            <View style={styles.statItem}>
              <Text style={styles.statNumber}>234</Text>
              <Text style={styles.statLabel}>Today</Text>
            </View>
          </View>
        )}

        {/* Category Tabs */}
        <ScrollView 
          horizontal 
          showsHorizontalScrollIndicator={false}
          style={styles.categoryScroll}
          contentContainerStyle={styles.categoryContainer}
        >
          <TouchableOpacity
            style={[
              styles.categoryTab,
              selectedCategory === 'all' && styles.categoryTabActive
            ]}
            onPress={() => setSelectedCategory('all')}
          >
            <Text style={[
              styles.categoryText,
              selectedCategory === 'all' && styles.categoryTextActive
            ]}>
              All Posts
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.categoryTab,
              selectedCategory === 'Career Advice' && styles.categoryTabActive
            ]}
            onPress={() => setSelectedCategory('Career Advice')}
          >
            <Text style={[
              styles.categoryText,
              selectedCategory === 'Career Advice' && styles.categoryTextActive
            ]}>
              Career Advice
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.categoryTab,
              selectedCategory === 'Upskilling' && styles.categoryTabActive
            ]}
            onPress={() => setSelectedCategory('Upskilling')}
          >
            <Text style={[
              styles.categoryText,
              selectedCategory === 'Upskilling' && styles.categoryTextActive
            ]}>
              Upskilling
            </Text>
          </TouchableOpacity>
          <TouchableOpacity
            style={[
              styles.categoryTab,
              selectedCategory === 'Academics' && styles.categoryTabActive
            ]}
            onPress={() => setSelectedCategory('Academics')}
          >
            <Text style={[
              styles.categoryText,
              selectedCategory === 'Academics' && styles.categoryTextActive
            ]}>
              Academics
            </Text>
          </TouchableOpacity>
        </ScrollView>
      </View>

      <ScrollView 
        style={styles.scrollView}
        contentContainerStyle={styles.content}
        showsVerticalScrollIndicator={false}
      >
        {/* Trending Topics */}
        <View style={styles.trendingSection}>
          <View style={styles.trendingSectionHeader}>
            <TrendingUp color="#F97316" size={18} />
            <Text style={styles.trendingTitle}>Trending Topics</Text>
          </View>
          <ScrollView 
            horizontal 
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.trendingScroll}
          >
            {trendingTopics.map((topic, idx) => (
              <View key={idx} style={styles.trendingTag}>
                <Text style={styles.trendingTagText}>#{topic.name}</Text>
                <Text style={styles.trendingTagCount}>{topic.posts}</Text>
              </View>
            ))}
          </ScrollView>
        </View>

        {/* Pinned Posts */}
        {pinnedPosts.length > 0 && (
          <View style={styles.pinnedSection}>
            <View style={styles.sectionHeader}>
              <Award color="#F59E0B" size={18} />
              <Text style={styles.sectionTitle}>Pinned Posts</Text>
            </View>
            {pinnedPosts.map(post => (
              <PostCard 
                key={post.id} 
                post={post} 
                onVote={handleVote}
                onPress={() => setSelectedPost(post)}
                isPinned
              />
            ))}
          </View>
        )}

        {/* Regular Posts */}
        <View style={styles.postsSection}>
          {regularPosts.map(post => (
            <PostCard 
              key={post.id} 
              post={post} 
              onVote={handleVote}
              onPress={() => setSelectedPost(post)}
            />
          ))}
        </View>
      </ScrollView>

      {/* FAB */}
      <TouchableOpacity 
        style={styles.fab}
        onPress={() => onNavigate('Placeholder')}
      >
        <Plus color="#FFFFFF" size={24} />
      </TouchableOpacity>
    </View>
  );
};

interface PostCardProps {
  post: ForumPost;
  onVote: (id: number, direction: 'up' | 'down') => void;
  onPress: () => void;
  isPinned?: boolean;
}

const PostCard: React.FC<PostCardProps> = ({ post, onVote, onPress, isPinned = false }) => {
  const [isBookmarked, setIsBookmarked] = useState(false);

  return (
    <TouchableOpacity 
      style={[styles.postCard, isPinned && styles.postCardPinned]} 
      onPress={onPress}
      activeOpacity={0.7}
    >
      <View style={styles.postCardContent}>
        {/* Left: Voting */}
        <View style={styles.votingSection}>
          <TouchableOpacity 
            onPress={(e) => {
              e.stopPropagation();
              onVote(post.id, 'up');
            }}
            style={styles.voteButton}
          >
            <ArrowUp color="#6B7280" size={18} />
          </TouchableOpacity>
          <Text style={styles.voteCount}>{post.upvotes}</Text>
          <TouchableOpacity 
            onPress={(e) => {
              e.stopPropagation();
              onVote(post.id, 'down');
            }}
            style={styles.voteButton}
          >
            <ArrowDown color="#6B7280" size={18} />
          </TouchableOpacity>
        </View>

        {/* Right: Content */}
        <View style={styles.postContent}>
          {/* Meta */}
          <View style={styles.postMeta}>
            <View style={styles.avatar}>
              <Text style={styles.avatarText}>{post.avatar}</Text>
            </View>
            <Text style={styles.authorName}>{post.author}</Text>
            <Text style={styles.metaDot}>•</Text>
            <View style={styles.categoryBadge}>
              <Text style={styles.categoryBadgeText}>{post.category}</Text>
            </View>
          </View>

          {isPinned && (
            <View style={styles.pinnedBadge}>
              <Award color="#F59E0B" size={12} />
              <Text style={styles.pinnedText}>Pinned</Text>
            </View>
          )}

          {/* Title */}
          <Text style={styles.postTitle} numberOfLines={2}>
            {post.title}
          </Text>

          {/* Preview */}
          <Text style={styles.postPreview} numberOfLines={2}>
            {post.content}
          </Text>

          {/* Tags */}
          <View style={styles.tagsContainer}>
            {post.tags.slice(0, 3).map((tag, idx) => (
              <View key={idx} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>

          {/* Actions */}
          <View style={styles.postActions}>
            <View style={styles.actionItem}>
              <MessageSquare color="#6B7280" size={16} />
              <Text style={styles.actionText}>{post.comments}</Text>
            </View>
            <TouchableOpacity 
              style={styles.actionItem}
              onPress={(e) => {
                e.stopPropagation();
                setIsBookmarked(!isBookmarked);
              }}
            >
              <Bookmark 
                color={isBookmarked ? "#F59E0B" : "#6B7280"} 
                size={16}
                fill={isBookmarked ? "#F59E0B" : "none"}
              />
            </TouchableOpacity>
            <TouchableOpacity style={styles.actionItem}>
              <Share2 color="#6B7280" size={16} />
            </TouchableOpacity>
            <View style={styles.actionItem}>
              <Clock color="#6B7280" size={14} />
              <Text style={styles.actionTextSmall}>{post.time}</Text>
            </View>
          </View>
        </View>
      </View>
    </TouchableOpacity>
  );
};

// Continued in next message...
// Continued from ForumScreen.tsx...

interface PostDetailScreenProps {
  post: ForumPost;
  onBack: () => void;
  onVote: (id: number, direction: 'up' | 'down') => void;
}

// Mock comments data
const mockComments: { [key: number]: any[] } = {
  1: [
    {
      id: 1,
      author: "placedSenior",
      avatar: "PS",
      content: "I was in the same boat! What worked for me was doing leetcode early morning (6-7 AM) before classes. Just one problem a day. Also, I'd use commute time to watch solution videos. Consistency over quantity is key!",
      upvotes: 45,
      time: "2h ago",
      replies: [
        {
          id: 2,
          author: "techEnthusiast",
          avatar: "TE",
          content: "Thanks! Did you follow any specific pattern or just random problems?",
          upvotes: 12,
          time: "2h ago",
          replies: []
        }
      ]
    },
    {
      id: 3,
      author: "codingNinja99",
      avatar: "CN",
      content: "Try the Pomodoro technique. 25 min focused study, 5 min break. I do 2-3 sessions of leetcode after dinner. Also, don't try to do hard problems when you're tired - stick to easy/medium.",
      upvotes: 32,
      time: "1h ago",
      replies: []
    }
  ],
  2: [
    {
      id: 1,
      author: "systemDesignPro",
      avatar: "SP",
      content: "Check out these free resources: 1) Gaurav Sen's YouTube channel 2) System Design Primer on GitHub 3) ByteByteGo newsletter 4) DesignGuru's free articles. Start with basics like Load Balancers, Caching, and Databases.",
      upvotes: 89,
      time: "4h ago",
      replies: []
    },
    {
      id: 2,
      author: "placedSenior",
      avatar: "PS",
      content: "I'd also recommend practicing by designing systems you use daily - WhatsApp, Instagram, etc. Write it down, identify bottlenecks, think about scaling. This helped me more than just watching videos.",
      upvotes: 67,
      time: "3h ago",
      replies: []
    }
  ]
};

const PostDetailScreen: React.FC<PostDetailScreenProps> = ({ post, onBack, onVote }) => {
  const [commentText, setCommentText] = useState('');
  const [isBookmarked, setIsBookmarked] = useState(false);
  const [showCommentBox, setShowCommentBox] = useState(false);
  const comments = mockComments[post.id] || [];

  return (
    <View style={styles.container}>
      {/* Header */}
      <View style={styles.detailHeader}>
        <TouchableOpacity onPress={onBack} style={styles.backButton}>
          <Text style={styles.backButtonText}>← Back</Text>
        </TouchableOpacity>
        <Text style={styles.detailHeaderTitle}>Discussion</Text>
        <View style={styles.headerSpacer} />
      </View>

      <ScrollView 
        style={styles.detailScrollView}
        contentContainerStyle={styles.detailContent}
        showsVerticalScrollIndicator={false}
      >
        {/* Post Content Card */}
        <View style={styles.postDetailCard}>
          {/* Author Info */}
          <View style={styles.postDetailHeader}>
            <View style={styles.detailAvatar}>
              <Text style={styles.detailAvatarText}>{post.avatar}</Text>
            </View>
            <View style={styles.postDetailMeta}>
              <Text style={styles.detailAuthor}>{post.author}</Text>
              <View style={styles.detailMetaRow}>
                <View style={styles.categoryBadge}>
                  <Text style={styles.categoryBadgeText}>{post.category}</Text>
                </View>
                {post.isPinned && (
                  <View style={styles.pinnedBadgeSmall}>
                    <Award color="#F59E0B" size={10} />
                    <Text style={styles.pinnedTextSmall}>Pinned</Text>
                  </View>
                )}
                <Clock color="#9CA3AF" size={12} />
                <Text style={styles.detailTime}>{post.time}</Text>
              </View>
            </View>
          </View>

          {/* Title */}
          <Text style={styles.postDetailTitle}>{post.title}</Text>

          {/* Full Content */}
          <Text style={styles.postDetailFullContent}>{post.fullContent}</Text>

          {/* Tags */}
          <View style={styles.detailTags}>
            {post.tags.map((tag, idx) => (
              <View key={idx} style={styles.tag}>
                <Text style={styles.tagText}>{tag}</Text>
              </View>
            ))}
          </View>

          {/* Voting & Actions */}
          <View style={styles.postDetailActions}>
            <View style={styles.detailVoting}>
              <TouchableOpacity 
                onPress={() => onVote(post.id, 'up')}
                style={styles.detailVoteButton}
              >
                <ArrowUp color="#F97316" size={20} />
              </TouchableOpacity>
              <Text style={styles.detailVoteCount}>{post.upvotes}</Text>
              <TouchableOpacity 
                onPress={() => onVote(post.id, 'down')}
                style={styles.detailVoteButton}
              >
                <ArrowDown color="#6B7280" size={20} />
              </TouchableOpacity>
            </View>

            <View style={styles.detailActionButtons}>
              <TouchableOpacity style={styles.detailActionButton}>
                <MessageSquare color="#6B7280" size={18} />
                <Text style={styles.detailActionButtonText}>{post.comments}</Text>
              </TouchableOpacity>
              <TouchableOpacity 
                style={styles.detailActionButton}
                onPress={() => setIsBookmarked(!isBookmarked)}
              >
                <Bookmark 
                  color={isBookmarked ? "#F59E0B" : "#6B7280"} 
                  size={18}
                  fill={isBookmarked ? "#F59E0B" : "none"}
                />
              </TouchableOpacity>
              <TouchableOpacity style={styles.detailActionButton}>
                <Share2 color="#6B7280" size={18} />
              </TouchableOpacity>
            </View>
          </View>
        </View>

        {/* Comment Input */}
        <View style={styles.commentInputCard}>
          <Text style={styles.commentInputTitle}>Add a Comment</Text>
          {!showCommentBox ? (
            <TouchableOpacity 
              style={styles.commentInputPlaceholder}
              onPress={() => setShowCommentBox(true)}
            >
              <View style={styles.commentInputAvatar}>
                <Text style={styles.commentInputAvatarText}>You</Text>
              </View>
              <Text style={styles.commentInputPlaceholderText}>
                What are your thoughts?
              </Text>
            </TouchableOpacity>
          ) : (
            <View style={styles.commentInputActive}>
              <View style={styles.commentInputAvatar}>
                <Text style={styles.commentInputAvatarText}>You</Text>
              </View>
              <View style={styles.commentInputBox}>
                <TextInput
                  value={commentText}
                  onChangeText={setCommentText}
                  placeholder="What are your thoughts?"
                  placeholderTextColor="#9CA3AF"
                  multiline
                  style={styles.commentTextInput}
                />
                <View style={styles.commentInputActions}>
                  <TouchableOpacity 
                    style={styles.commentCancelButton}
                    onPress={() => {
                      setShowCommentBox(false);
                      setCommentText('');
                    }}
                  >
                    <Text style={styles.commentCancelText}>Cancel</Text>
                  </TouchableOpacity>
                  <TouchableOpacity style={styles.commentSubmitButton}>
                    <Text style={styles.commentSubmitText}>Comment</Text>
                  </TouchableOpacity>
                </View>
              </View>
            </View>
          )}
        </View>

        {/* Comments Section */}
        <View style={styles.commentsSection}>
          <Text style={styles.commentsSectionTitle}>
            {comments.length} Comment{comments.length !== 1 ? 's' : ''}
          </Text>
          {comments.map(comment => (
            <CommentCard key={comment.id} comment={comment} />
          ))}
        </View>
      </ScrollView>
    </View>
  );
};

interface CommentCardProps {
  comment: any;
  isReply?: boolean;
}

const CommentCard: React.FC<CommentCardProps> = ({ comment, isReply = false }) => {
  const [showReplyBox, setShowReplyBox] = useState(false);
  const [replyText, setReplyText] = useState('');

  return (
    <View style={[styles.commentCard, isReply && styles.commentCardReply]}>
      {/* Comment Header */}
      <View style={styles.commentHeader}>
        <View style={styles.commentAvatar}>
          <Text style={styles.commentAvatarText}>{comment.avatar}</Text>
        </View>
        <View style={styles.commentHeaderInfo}>
          <View style={styles.commentHeaderTop}>
            <Text style={styles.commentAuthor}>{comment.author}</Text>
            <Text style={styles.commentDot}>•</Text>
            <Text style={styles.commentTime}>{comment.time}</Text>
          </View>
        </View>
      </View>

      {/* Comment Content */}
      <Text style={styles.commentContent}>{comment.content}</Text>

      {/* Comment Actions */}
      <View style={styles.commentActions}>
        <View style={styles.commentVoting}>
          <TouchableOpacity style={styles.commentVoteButton}>
            <ArrowUp color="#6B7280" size={14} />
          </TouchableOpacity>
          <Text style={styles.commentVoteCount}>{comment.upvotes}</Text>
          <TouchableOpacity style={styles.commentVoteButton}>
            <ArrowDown color="#6B7280" size={14} />
          </TouchableOpacity>
        </View>
        <TouchableOpacity 
          style={styles.commentReplyButton}
          onPress={() => setShowReplyBox(!showReplyBox)}
        >
          <MessageSquare color="#6B7280" size={14} />
          <Text style={styles.commentReplyText}>Reply</Text>
        </TouchableOpacity>
      </View>

      {/* Reply Box */}
      {showReplyBox && (
        <View style={styles.replyBox}>
          <View style={styles.replyInputRow}>
            <View style={styles.replyAvatar}>
              <Text style={styles.replyAvatarText}>You</Text>
            </View>
            <View style={styles.replyInputContainer}>
              <TextInput
                value={replyText}
                onChangeText={setReplyText}
                placeholder="Write a reply..."
                placeholderTextColor="#9CA3AF"
                multiline
                style={styles.replyTextInput}
              />
              <View style={styles.replyActions}>
                <TouchableOpacity 
                  style={styles.replyCancelButton}
                  onPress={() => {
                    setShowReplyBox(false);
                    setReplyText('');
                  }}
                >
                  <Text style={styles.replyCancelText}>Cancel</Text>
                </TouchableOpacity>
                <TouchableOpacity style={styles.replySubmitButton}>
                  <Text style={styles.replySubmitText}>Reply</Text>
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>
      )}

      {/* Nested Replies */}
      {comment.replies && comment.replies.length > 0 && (
        <View style={styles.repliesContainer}>
          {comment.replies.map((reply: any) => (
            <CommentCard key={reply.id} comment={reply} isReply={true} />
          ))}
        </View>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: '#F9FAFB',
  },
  header: {
    backgroundColor: '#FFFFFF',
    paddingTop: 90,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
  },
  headerTop: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 12,
  },
  logoContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  logoText: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#111827',
  },
  logoSubtext: {
    fontSize: 11,
    color: '#6B7280',
  },
  statsButton: {
    padding: 8,
    backgroundColor: '#EFF6FF',
    borderRadius: 8,
  },
  statsPanel: {
    flexDirection: 'row',
    justifyContent: 'space-around',
    paddingVertical: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 8,
    marginBottom: 12,
  },
  statItem: {
    alignItems: 'center',
  },
  statNumber: {
    fontSize: 18,
    fontWeight: 'bold',
    color: '#3B82F6',
  },
  statNumberGreen: {
    color: '#10B981',
  },
  statLabel: {
    fontSize: 11,
    color: '#6B7280',
    marginTop: 2,
  },
  categoryScroll: {
    marginBottom: 0,
  },
  categoryContainer: {
    gap: 8,
    paddingRight: 16,
  },
  categoryTab: {
    paddingHorizontal: 14,
    paddingVertical: 8,
    borderRadius: 20,
    backgroundColor: '#F3F4F6',
  },
  categoryTabActive: {
    backgroundColor: '#3B82F6',
  },
  categoryText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#6B7280',
  },
  categoryTextActive: {
    color: '#FFFFFF',
  },
  scrollView: {
    flex: 1,
  },
  content: {
    paddingBottom: 100,
  },
  trendingSection: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  trendingSectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  trendingTitle: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
  },
  trendingScroll: {
    gap: 8,
    paddingRight: 16,
  },
  trendingTag: {
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 16,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  trendingTagText: {
    fontSize: 12,
    fontWeight: '600',
    color: '#92400E',
  },
  trendingTagCount: {
    fontSize: 11,
    color: '#B45309',
  },
  pinnedSection: {
    paddingHorizontal: 16,
    paddingTop: 12,
    marginBottom: 12,
  },
  sectionHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    marginBottom: 12,
  },
  sectionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: '#6B7280',
  },
  postsSection: {
    paddingHorizontal: 16,
    gap: 12,
  },
  postCard: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    marginBottom: 12,
  },
  postCardPinned: {
    borderColor: '#F59E0B',
    backgroundColor: '#FFFBEB',
  },
  postCardContent: {
    flexDirection: 'row',
    padding: 12,
    gap: 12,
  },
  votingSection: {
    alignItems: 'center',
    gap: 4,
    paddingTop: 4,
  },
  voteButton: {
    padding: 4,
  },
  voteCount: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  postContent: {
    flex: 1,
  },
  postMeta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    marginBottom: 8,
  },
  avatar: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  avatarText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  authorName: {
    fontSize: 13,
    fontWeight: '600',
    color: '#111827',
  },
  metaDot: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  categoryBadge: {
    backgroundColor: '#EFF6FF',
    paddingHorizontal: 8,
    paddingVertical: 2,
    borderRadius: 8,
  },
  categoryBadgeText: {
    fontSize: 11,
    fontWeight: '500',
    color: '#3B82F6',
  },
  pinnedBadge: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 8,
  },
  pinnedText: {
    fontSize: 11,
    fontWeight: '600',
    color: '#F59E0B',
  },
  postTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 6,
    lineHeight: 22,
  },
  postPreview: {
    fontSize: 13,
    color: '#6B7280',
    lineHeight: 18,
    marginBottom: 8,
  },
  tagsContainer: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 6,
    marginBottom: 10,
  },
  tag: {
    backgroundColor: '#F3F4F6',
    paddingHorizontal: 8,
    paddingVertical: 3,
    borderRadius: 8,
  },
  tagText: {
    fontSize: 11,
    color: '#6B7280',
    fontWeight: '500',
  },
  postActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
  },
  actionItem: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  actionText: {
    fontSize: 13,
    color: '#6B7280',
    fontWeight: '500',
  },
  actionTextSmall: {
    fontSize: 11,
    color: '#9CA3AF',
  },
  fab: {
    position: 'absolute',
    bottom: 90,
    right: 16,
    width: 56,
    height: 56,
    borderRadius: 28,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 4 },
    shadowOpacity: 0.3,
    shadowRadius: 8,
    elevation: 8,
  },
  
  // Post Detail Styles
  detailHeader: {
    backgroundColor: '#FFFFFF',
    paddingTop: 60,
    paddingHorizontal: 16,
    paddingBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#E5E7EB',
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  backButton: {
    padding: 8,
  },
  backButtonText: {
    fontSize: 15,
    color: '#3B82F6',
    fontWeight: '500',
  },
  detailHeaderTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
  },
  headerSpacer: {
    width: 60,
  },
  detailScrollView: {
    flex: 1,
  },
  detailContent: {
    paddingBottom: 100,
  },
  postDetailCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  postDetailHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
    marginBottom: 12,
  },
  detailAvatar: {
    width: 40,
    height: 40,
    borderRadius: 20,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  detailAvatarText: {
    fontSize: 14,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  postDetailMeta: {
    flex: 1,
  },
  detailAuthor: {
    fontSize: 15,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 4,
  },
  detailMetaRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  pinnedBadgeSmall: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
    backgroundColor: '#FEF3C7',
    paddingHorizontal: 6,
    paddingVertical: 2,
    borderRadius: 8,
  },
  pinnedTextSmall: {
    fontSize: 10,
    fontWeight: '600',
    color: '#F59E0B',
  },
  detailTime: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  postDetailTitle: {
    fontSize: 22,
    fontWeight: 'bold',
    color: '#111827',
    marginBottom: 12,
    lineHeight: 30,
  },
  postDetailFullContent: {
    fontSize: 15,
    color: '#374151',
    lineHeight: 24,
    marginBottom: 16,
  },
  detailTags: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 8,
    marginBottom: 16,
  },
  postDetailActions: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingTop: 16,
    borderTopWidth: 1,
    borderTopColor: '#F3F4F6',
  },
  detailVoting: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    backgroundColor: '#F9FAFB',
    paddingHorizontal: 12,
    paddingVertical: 8,
    borderRadius: 20,
  },
  detailVoteButton: {
    padding: 4,
  },
  detailVoteCount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: '#111827',
  },
  detailActionButtons: {
    flexDirection: 'row',
    gap: 16,
  },
  detailActionButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
    padding: 8,
  },
  detailActionButtonText: {
    fontSize: 14,
    color: '#6B7280',
    fontWeight: '500',
  },
  
  // Comment Input Styles
  commentInputCard: {
    backgroundColor: '#FFFFFF',
    padding: 16,
    marginBottom: 12,
    borderBottomWidth: 1,
    borderBottomColor: '#F3F4F6',
  },
  commentInputTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 12,
  },
  commentInputPlaceholder: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    padding: 12,
    backgroundColor: '#F9FAFB',
    borderRadius: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  commentInputAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  commentInputAvatarText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  commentInputPlaceholderText: {
    fontSize: 14,
    color: '#9CA3AF',
  },
  commentInputActive: {
    flexDirection: 'row',
    gap: 12,
  },
  commentInputBox: {
    flex: 1,
  },
  commentTextInput: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 12,
    padding: 12,
    fontSize: 14,
    color: '#111827',
    minHeight: 80,
    textAlignVertical: 'top',
    marginBottom: 8,
  },
  commentInputActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  commentCancelButton: {
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  commentCancelText: {
    fontSize: 14,
    fontWeight: '500',
    color: '#6B7280',
  },
  commentSubmitButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  commentSubmitText: {
    fontSize: 14,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  
  // Comments Section Styles
  commentsSection: {
    padding: 16,
  },
  commentsSectionTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: '#111827',
    marginBottom: 16,
  },
  commentCard: {
    backgroundColor: '#FFFFFF',
    borderRadius: 12,
    padding: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: '#E5E7EB',
  },
  commentCardReply: {
    marginLeft: 24,
    borderLeftWidth: 2,
    borderLeftColor: '#E5E7EB',
    borderRadius: 0,
    borderTopWidth: 0,
    borderRightWidth: 0,
    borderBottomWidth: 0,
    paddingLeft: 12,
  },
  commentHeader: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 10,
    marginBottom: 8,
  },
  commentAvatar: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  commentAvatarText: {
    fontSize: 11,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  commentHeaderInfo: {
    flex: 1,
  },
  commentHeaderTop: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  commentAuthor: {
    fontSize: 14,
    fontWeight: '600',
    color: '#111827',
  },
  commentDot: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  commentTime: {
    fontSize: 12,
    color: '#9CA3AF',
  },
  commentContent: {
    fontSize: 14,
    color: '#374151',
    lineHeight: 20,
    marginBottom: 10,
    marginLeft: 42,
  },
  commentActions: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 16,
    marginLeft: 42,
  },
  commentVoting: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  commentVoteButton: {
    padding: 4,
  },
  commentVoteCount: {
    fontSize: 13,
    fontWeight: '600',
    color: '#6B7280',
  },
  commentReplyButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    padding: 4,
  },
  commentReplyText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#6B7280',
  },
  
  // Reply Box Styles
  replyBox: {
    marginTop: 12,
    marginLeft: 42,
  },
  replyInputRow: {
    flexDirection: 'row',
    gap: 10,
  },
  replyAvatar: {
    width: 28,
    height: 28,
    borderRadius: 14,
    backgroundColor: '#3B82F6',
    justifyContent: 'center',
    alignItems: 'center',
  },
  replyAvatarText: {
    fontSize: 10,
    fontWeight: 'bold',
    color: '#FFFFFF',
  },
  replyInputContainer: {
    flex: 1,
  },
replyTextInput: {
    backgroundColor: '#F9FAFB',
    borderWidth: 1,
    borderColor: '#E5E7EB',
    borderRadius: 8,
    padding: 10,
    fontSize: 13,
    color: '#111827',
    minHeight: 60,
    textAlignVertical: 'top',
    marginBottom: 8,
  },
  replyActions: {
    flexDirection: 'row',
    justifyContent: 'flex-end',
    gap: 8,
  },
  replyCancelButton: {
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  replyCancelText: {
    fontSize: 13,
    fontWeight: '500',
    color: '#6B7280',
  },
  replySubmitButton: {
    backgroundColor: '#3B82F6',
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
  },
  replySubmitText: {
    fontSize: 13,
    fontWeight: '600',
    color: '#FFFFFF',
  },
  repliesContainer: {
    marginTop: 12,
  },
});
  