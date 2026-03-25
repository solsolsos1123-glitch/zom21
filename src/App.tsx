import { useState, useEffect, useRef } from 'react';
import { 
  Home, 
  Users, 
  Skull, 
  Map as MapIcon, 
  MessageSquare, 
  Bell, 
  User as UserIcon, 
  Search, 
  Menu,
  X,
  ChevronRight,
  Heart,
  MessageCircle,
  ShieldAlert,
  Lock,
  Eye,
  EyeOff,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Music
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { CHARACTERS, ZOMBIES, DORM_INFO } from './constants';
import { Character, Zombie, Post } from './types';

const INITIAL_POSTS: Post[] = [
  {
    id: '1',
    board: '자유게시판',
    title: '오늘 정문 쪽 워커들 좀 많지 않냐?',
    content: '아까 자원 확보하러 나갔다가 식겁했네... 다들 조심해라.',
    author: '익명',
    date: '10분 전',
    likes: 12,
    comments: 2,
    commentList: [
      { id: 'c1', author: '익명1', content: '나도 아까 봤는데 진짜 장난 아니더라.', date: '8분 전' },
      { id: 'c2', author: '익명2', content: '당분간 정문 쪽은 피하는 게 상책일 듯.', date: '5분 전' }
    ]
  },
  {
    id: '2',
    board: '생존전략',
    title: '탱커 상대할 때 팁 준다',
    content: '무조건 거리 벌려라. 복부 부풀어 오르면 무조건 튀어야 함. 화상 입으면 답 없다.',
    author: '익명',
    date: '30분 전',
    likes: 45,
    comments: 1,
    commentList: [
      { id: 'c3', author: '익명1', content: '맞아, 저번에 방어구 녹아내리는 거 보고 기겁함.', date: '20분 전' }
    ]
  },
  {
    id: '3',
    board: '정보공유',
    title: 'B1층 발전기 소음 줄이는 법 아는 사람?',
    content: '지구가 고치고 있긴 한데 소리가 너무 커서 사이렌 꼬일까 봐 걱정됨.',
    author: '익명',
    date: '1시간 전',
    likes: 8,
    comments: 1,
    commentList: [
      { id: 'c4', author: '익명1', content: '흡음재로 쓸만한 거 2층 창고에 좀 남아있을 거야.', date: '45분 전' }
    ]
  },
  {
    id: '4',
    board: '비밀게시판',
    title: '반요한 신부님 성경 읽어주는 거 들은 사람?',
    content: '목소리 너무 좋아서 좀비 사태인 거 잠시 잊음... 근데 가끔 무서워.',
    author: '익명',
    date: '2시간 전',
    likes: 24,
    comments: 2,
    commentList: [
      { id: 'c5', author: '익명1', content: '사이비같음', date: '1시간 전' },
      { id: 'c6', author: '익명3', content: '근데 가끔 눈빛이 너무 진지해서 무서움...', date: '30분 전' }
    ]
  },
  {
    id: '5',
    board: '자유게시판',
    title: '시호린이 내 모종삽에 큐빅 박아줌 ㅋㅋㅋ',
    content: '전투용인데 너무 화려해진 거 아니냐고 ㅋㅋㅋ 근데 예쁘긴 함.',
    author: '익명',
    date: '3시간 전',
    likes: 15,
    comments: 1,
    commentList: [
      { id: 'c7', author: '익명1', content: '마음에 든다니 다행이야~♥', date: '2시간 전' }
    ]
  }
];

export default function App() {
  const [activeTab, setActiveTab] = useState<'home' | 'characters' | 'zombies' | 'map' | 'board'>('home');
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);
  const [showSecrets, setShowSecrets] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  
  const [posts, setPosts] = useState<Post[]>(INITIAL_POSTS);
  const [selectedPost, setSelectedPost] = useState<Post | null>(null);
  const [newPostTitle, setNewPostTitle] = useState('');
  const [newPostContent, setNewPostContent] = useState('');
  const [isWriting, setIsWriting] = useState(false);
  const [newComment, setNewComment] = useState('');
  
  // Music State
  const [isPlaying, setIsPlaying] = useState(false);
  const [volume, setVolume] = useState(0.5);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Everytime Red Theme
  const themeColor = '#c62917';

  useEffect(() => {
    if (audioRef.current) {
      audioRef.current.volume = volume;
    }
  }, [volume]);

  const togglePlay = () => {
    if (audioRef.current) {
      if (isPlaying) {
        audioRef.current.pause();
      } else {
        audioRef.current.play().catch(err => console.log("Audio play failed:", err));
      }
      setIsPlaying(!isPlaying);
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'home':
        return (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
              <h2 className="text-lg font-bold mb-4 flex items-center gap-2" style={{ color: themeColor }}>
                <Bell size={20} /> 실시간 인기 글
              </h2>
              <div className="divide-y divide-gray-100">
                {posts.slice(0, 5).map(post => (
                  <div 
                    key={post.id} 
                    onClick={() => { setSelectedPost(post); setActiveTab('board'); }}
                    className="py-3 cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    <p className="text-xs text-gray-400 mb-1">{post.board}</p>
                    <h3 className="font-medium text-gray-800 mb-1">{post.title}</h3>
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><Heart size={12} className="text-red-500" /> {post.likes}</span>
                      <span className="flex items-center gap-1"><MessageCircle size={12} className="text-blue-500" /> {post.comments}</span>
                      <span>{post.date}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <h2 className="font-bold mb-3 flex items-center gap-2"><Users size={18} /> 생존자 명단</h2>
                <div className="grid grid-cols-3 gap-2">
                  {CHARACTERS.slice(0, 6).map(char => (
                    <div 
                      key={char.id} 
                      onClick={() => { setSelectedCharacter(char); setActiveTab('characters'); }}
                      className="text-center p-2 rounded hover:bg-gray-50 cursor-pointer border border-transparent hover:border-gray-200"
                    >
                      <div className="w-10 h-10 bg-gray-100 rounded-full mx-auto mb-1 overflow-hidden">
                        <img 
                          src={`/assets/characters/${char.id}.png`} 
                          alt={char.name} 
                          className="w-full h-full object-cover"
                          onError={(e) => {
                            (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${char.name}&background=random`;
                          }}
                        />
                      </div>
                      <p className="text-xs font-medium">{char.name}</p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
                <h2 className="font-bold mb-3 flex items-center gap-2"><Skull size={18} /> 위험 개체 경보</h2>
                <div className="space-y-2">
                  {ZOMBIES.map(zombie => (
                    <div key={zombie.type} className="flex justify-between items-center text-sm p-2 bg-red-50 rounded text-red-700">
                      <span>{zombie.type}</span>
                      <ShieldAlert size={14} />
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        );

      case 'characters':
        return (
          <div className="space-y-4">
            {selectedCharacter ? (
              <motion.div 
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm"
              >
                <button 
                  onClick={() => setSelectedCharacter(null)}
                  className="text-sm text-gray-500 mb-4 flex items-center gap-1 hover:text-gray-800"
                >
                  <ChevronRight size={16} className="rotate-180" /> 목록으로 돌아가기
                </button>
                
                <div className="flex flex-col md:flex-row gap-6">
                  <div className="w-full md:w-1/3">
                    <div className="aspect-[3/4] bg-gray-100 rounded-lg overflow-hidden flex items-center justify-center text-gray-400 mb-4">
                      <img 
                        src={`/assets/characters/${selectedCharacter.id}.png`} 
                        alt={selectedCharacter.name} 
                        className="w-full h-full object-cover"
                        onError={(e) => {
                          (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${selectedCharacter.name}&background=random&size=512`;
                        }}
                      />
                    </div>
                    <div className="space-y-2">
                      <h1 className="text-2xl font-bold">{selectedCharacter.name}</h1>
                      <p className="text-sm text-gray-500">{selectedCharacter.job} | {selectedCharacter.age}세 | {selectedCharacter.gender}</p>
                      <div className="flex gap-2">
                        <span className="px-2 py-1 bg-blue-50 text-blue-600 text-xs rounded font-bold">{selectedCharacter.mbti}</span>
                        <span className="px-2 py-1 bg-purple-50 text-purple-600 text-xs rounded font-bold">{selectedCharacter.enneagram}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex-1 space-y-6">
                    <section>
                      <h3 className="font-bold border-b pb-1 mb-2">기본 정보</h3>
                      <ul className="text-sm space-y-1 text-gray-700">
                        <li><strong>외형:</strong> {selectedCharacter.appearance}</li>
                        <li><strong>성격:</strong> {selectedCharacter.personality}</li>
                        <li><strong>말투:</strong> {selectedCharacter.speech}</li>
                        <li><strong>특이사항:</strong> {selectedCharacter.specialty}</li>
                        <li><strong>거주지:</strong> {selectedCharacter.room}</li>
                      </ul>
                    </section>

                    <section>
                      <h3 className="font-bold border-b pb-1 mb-2 text-red-600">전투 정보</h3>
                      <p className="text-sm text-gray-700">{selectedCharacter.attack}</p>
                    </section>

                    <section className="bg-gray-50 p-4 rounded-lg border border-dashed border-gray-300">
                      <div className="flex justify-between items-center mb-3">
                        <h3 className="font-bold flex items-center gap-2 text-gray-800">
                          <Lock size={16} /> 기밀 사항 (🔐)
                        </h3>
                        <button 
                          onClick={() => setShowSecrets(!showSecrets)}
                          className="text-xs flex items-center gap-1 text-blue-600 hover:underline"
                        >
                          {showSecrets ? <><EyeOff size={14} /> 숨기기</> : <><Eye size={14} /> 보기</>}
                        </button>
                      </div>
                      
                      {showSecrets ? (
                        <div className="space-y-4">
                          <div>
                            <h4 className="text-xs font-bold text-gray-500 uppercase mb-1">과거 및 비밀</h4>
                            <ul className="text-sm list-disc list-inside space-y-1 text-gray-700">
                              {selectedCharacter.secret.map((s, i) => <li key={i}>{s}</li>)}
                            </ul>
                          </div>
                          <div className="pt-3 border-t border-gray-200">
                            <h4 className="text-xs font-bold text-red-500 uppercase mb-1">NSFW 지침</h4>
                            <div className="text-sm space-y-1 text-gray-700">
                              <p><strong>페티시:</strong> {selectedCharacter.nsfw.fetish}</p>
                              {selectedCharacter.nsfw.action && <p><strong>특이 행위:</strong> {selectedCharacter.nsfw.action}</p>}
                            </div>
                          </div>
                        </div>
                      ) : (
                        <p className="text-xs text-gray-400 italic">비밀 정보를 보려면 우측 상단의 '보기'를 클릭하세요.</p>
                      )}
                    </section>
                  </div>
                </div>
              </motion.div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                {CHARACTERS.map(char => (
                    <div 
                      key={char.id}
                      onClick={() => setSelectedCharacter(char)}
                      className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm hover:border-red-300 transition-all cursor-pointer group"
                    >
                      <div className="flex items-center gap-4">
                        <div className="w-12 h-12 bg-gray-100 rounded-full overflow-hidden flex items-center justify-center text-gray-400 group-hover:bg-red-50 transition-colors">
                          <img 
                            src={`/assets/characters/${char.id}.png`} 
                            alt={char.name} 
                            className="w-full h-full object-cover"
                            onError={(e) => {
                              (e.target as HTMLImageElement).src = `https://ui-avatars.com/api/?name=${char.name}&background=random`;
                            }}
                          />
                        </div>
                        <div>
                        <h3 className="font-bold text-gray-800">{char.name}</h3>
                        <p className="text-xs text-gray-500">{char.job}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        );

      case 'zombies':
        return (
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
              <h1 className="text-xl font-bold mb-6 flex items-center gap-2 text-red-600">
                <Skull /> 좀비 도감 (Zombie Encyclopedia)
              </h1>
              <div className="space-y-8">
                {ZOMBIES.map(zombie => (
                  <div key={zombie.type} className="border-l-4 border-red-500 pl-4 py-1">
                    <h2 className="text-lg font-bold text-gray-900 mb-2">{zombie.type}</h2>
                    <p className="text-sm text-gray-600 mb-3">{zombie.description}</p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <h3 className="text-xs font-bold text-gray-400 uppercase mb-1">주요 특징</h3>
                        <ul className="text-sm list-disc list-inside text-gray-700">
                          {zombie.features.map((f, i) => <li key={i}>{f}</li>)}
                        </ul>
                      </div>
                      <div>
                        <h3 className="text-xs font-bold text-red-400 uppercase mb-1">약점 및 주의사항</h3>
                        <p className="text-sm text-red-700">{zombie.weakness}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'map':
        return (
          <div className="space-y-4">
            <div className="bg-white p-6 rounded-lg border border-gray-200 shadow-sm">
              <h1 className="text-xl font-bold mb-4 flex items-center gap-2 text-blue-600">
                <MapIcon /> {DORM_INFO.name} 평면 조감도
              </h1>
              <p className="text-sm text-gray-600 mb-6">{DORM_INFO.description}</p>
              
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left border-collapse">
                  <thead>
                    <tr className="bg-gray-50 border-y border-gray-200">
                      <th className="px-4 py-3 font-bold text-gray-700">층별</th>
                      <th className="px-4 py-3 font-bold text-gray-700">주요 시설 및 용도</th>
                      <th className="px-4 py-3 font-bold text-gray-700">비고 (보안 및 동선)</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-100">
                    {DORM_INFO.floors.map((f, i) => (
                      <tr key={i} className="hover:bg-gray-50 transition-colors">
                        <td className="px-4 py-3 font-medium text-gray-900">{f.floor}</td>
                        <td className="px-4 py-3 text-gray-700">{f.facility}</td>
                        <td className="px-4 py-3 text-gray-500 italic">{f.note}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="p-4 bg-blue-50 rounded-lg border border-blue-100">
                  <h3 className="font-bold text-blue-800 mb-2">대학교</h3>
                  <ul className="text-xs space-y-1 text-blue-700 list-disc list-inside">
                    <li>동/서/남문: 바리게이트 물리적 봉쇄 완료</li>
                    <li>북측: 험준한 산악 지형 (출입문 없음)</li>
                    <li>내부에 좀비 많음</li>
                  </ul>
                </div>
                <div className="p-4 bg-red-50 rounded-lg border border-red-100">
                  <h3 className="font-bold text-red-800 mb-2">지하 통로</h3>
                  <ul className="text-xs space-y-1 text-red-700 list-disc list-inside">
                    <li>현재 상태: 거점 공간이나 쓸만한 공간에서는 바리게이트로 막아둠</li>
                    <li>전략적 가치: 최후의 보루 혹은 은밀한 탈출구</li>
                    <li>통로 내부에도 좀비 있음</li>
                  </ul>
                </div>
              </div>
            </div>
          </div>
        );

      case 'board':
        if (selectedPost) {
          return (
            <motion.div 
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-white rounded-lg border border-gray-200 shadow-sm overflow-hidden"
            >
              <div className="p-4 border-b border-gray-100 flex items-center gap-2">
                <button 
                  onClick={() => setSelectedPost(null)}
                  className="p-1 hover:bg-gray-100 rounded-full"
                >
                  <ChevronRight size={20} className="rotate-180" />
                </button>
                <h2 className="font-bold text-gray-800">{selectedPost.board}</h2>
              </div>

              <div className="p-4 border-b border-gray-100">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-10 h-10 bg-gray-100 rounded-lg flex items-center justify-center text-gray-400">
                    <UserIcon size={20} />
                  </div>
                  <div>
                    <p className="text-sm font-bold">{selectedPost.author}</p>
                    <p className="text-[10px] text-gray-400">{selectedPost.date}</p>
                  </div>
                </div>
                <h1 className="text-xl font-bold mb-4">{selectedPost.title}</h1>
                <p className="text-gray-700 leading-relaxed whitespace-pre-wrap mb-6">{selectedPost.content}</p>
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <span className="flex items-center gap-1"><Heart size={14} className="text-red-500" /> {selectedPost.likes}</span>
                  <span className="flex items-center gap-1"><MessageCircle size={14} className="text-blue-500" /> {selectedPost.comments}</span>
                </div>
              </div>

              {/* Comments Section */}
              <div className="bg-gray-50 p-4">
                <h3 className="text-sm font-bold mb-4 flex items-center gap-2">
                  <MessageCircle size={16} /> 댓글 {selectedPost.comments}
                </h3>
                <div className="space-y-3 mb-6">
                  {selectedPost.commentList?.map(comment => (
                    <div key={comment.id} className="bg-white p-3 rounded border border-gray-100 shadow-sm">
                      <div className="flex justify-between items-center mb-1">
                        <span className="text-xs font-bold">{comment.author}</span>
                        <span className="text-[10px] text-gray-400">{comment.date}</span>
                      </div>
                      <p className="text-sm text-gray-700">{comment.content}</p>
                    </div>
                  ))}
                </div>

                {/* Write Comment */}
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="댓글을 입력하세요..." 
                    value={newComment}
                    onChange={(e) => setNewComment(e.target.value)}
                    className="flex-1 p-2 text-sm border border-gray-200 rounded focus:outline-none focus:border-red-300"
                  />
                  <button 
                    onClick={() => {
                      if (!newComment) return;
                      const updatedPost = {
                        ...selectedPost,
                        comments: selectedPost.comments + 1,
                        commentList: [
                          ...(selectedPost.commentList || []),
                          {
                            id: Date.now().toString(),
                            author: '익명',
                            content: newComment,
                            date: '방금 전'
                          }
                        ]
                      };
                      setPosts(posts.map(p => p.id === selectedPost.id ? updatedPost : p));
                      setSelectedPost(updatedPost);
                      setNewComment('');
                    }}
                    className="px-4 py-2 bg-red-600 text-white text-sm font-bold rounded hover:bg-red-700"
                  >
                    등록
                  </button>
                </div>
              </div>
            </motion.div>
          );
        }
        return (
          <div className="space-y-4">
            <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
              <div className="flex justify-between items-center mb-4">
                <h1 className="text-xl font-bold flex items-center gap-2" style={{ color: themeColor }}>
                  <MessageSquare /> 자유게시판
                </h1>
                <button 
                  onClick={() => setIsWriting(!isWriting)}
                  className="px-4 py-2 bg-red-600 text-white text-sm font-bold rounded hover:bg-red-700 transition-colors"
                >
                  {isWriting ? '취소' : '글 쓰기'}
                </button>
              </div>

              {isWriting && (
                <motion.div 
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: 'auto', opacity: 1 }}
                  className="mb-6 p-4 bg-gray-50 rounded-lg border border-gray-200 overflow-hidden"
                >
                  <input 
                    type="text" 
                    placeholder="글 제목" 
                    value={newPostTitle}
                    onChange={(e) => setNewPostTitle(e.target.value)}
                    className="w-full p-2 mb-2 border border-gray-200 rounded focus:outline-none focus:border-red-300"
                  />
                  <textarea 
                    placeholder="내용을 입력하세요..." 
                    rows={4}
                    value={newPostContent}
                    onChange={(e) => setNewPostContent(e.target.value)}
                    className="w-full p-2 mb-3 border border-gray-200 rounded focus:outline-none focus:border-red-300 resize-none"
                  />
                  <div className="flex justify-end">
                    <button 
                      onClick={() => {
                        if (!newPostTitle || !newPostContent) return;
                        const post: Post = {
                          id: Date.now().toString(),
                          board: '자유게시판',
                          title: newPostTitle,
                          content: newPostContent,
                          author: '익명',
                          date: '방금 전',
                          likes: 0,
                          comments: 0,
                          commentList: []
                        };
                        setPosts([post, ...posts]);
                        setNewPostTitle('');
                        setNewPostContent('');
                        setIsWriting(false);
                      }}
                      className="px-6 py-2 bg-red-600 text-white text-sm font-bold rounded hover:bg-red-700"
                    >
                      등록
                    </button>
                  </div>
                </motion.div>
              )}

              <div className="divide-y divide-gray-100">
                {posts.map(post => (
                  <div 
                    key={post.id} 
                    onClick={() => setSelectedPost(post)}
                    className="py-4 cursor-pointer hover:bg-gray-50 transition-colors"
                  >
                    <div className="flex items-center gap-2 mb-1">
                      <div className="w-6 h-6 bg-gray-100 rounded-full flex items-center justify-center text-[10px] text-gray-500">
                        {post.author[0]}
                      </div>
                      <span className="text-xs font-bold">{post.author}</span>
                      <span className="text-[10px] text-gray-400">{post.date}</span>
                    </div>
                    <h3 className="font-bold text-gray-800 mb-1">{post.title}</h3>
                    <p className="text-sm text-gray-600 line-clamp-2 mb-3">{post.content}</p>
                    <div className="flex items-center gap-3 text-xs text-gray-400">
                      <span className="flex items-center gap-1"><Heart size={12} className="text-red-500" /> {post.likes}</span>
                      <span className="flex items-center gap-1"><MessageCircle size={12} className="text-blue-500" /> {post.comments}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 font-sans text-gray-900">
      {/* Background Music */}
      <audio 
        ref={audioRef} 
        src="/assets/bgm/main.mp3" 
        loop 
        onError={(e) => {
          // Fallback to placeholder if local file doesn't exist yet
          const audio = e.target as HTMLAudioElement;
          if (!audio.src.includes('soundhelix')) {
            audio.src = "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3";
          }
        }}
      />

      {/* Header */}
      <header className="sticky top-0 z-50 bg-white border-b border-gray-200 px-4 h-14 flex items-center justify-between">
        <div className="flex items-center gap-4">
          <button 
            onClick={() => setIsMenuOpen(true)}
            className="p-2 hover:bg-gray-100 rounded-full md:hidden"
          >
            <Menu size={20} />
          </button>
          <div 
            className="flex items-center gap-1 cursor-pointer" 
            onClick={() => { setActiveTab('home'); setSelectedCharacter(null); }}
          >
            <div className="w-8 h-8 bg-red-600 rounded flex items-center justify-center text-white font-black text-xl italic">
              E
            </div>
            <div className="hidden sm:block">
              <h1 className="text-xs font-bold text-red-600 leading-tight">청솔대</h1>
              <h1 className="text-sm font-black tracking-tighter leading-tight">에브리타임</h1>
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          {/* Music Control in Header for Mobile */}
          <button 
            onClick={togglePlay}
            className="p-2 hover:bg-gray-100 rounded-full text-red-600 md:hidden"
          >
            {isPlaying ? <Pause size={20} /> : <Play size={20} />}
          </button>
          <button className="p-2 hover:bg-gray-100 rounded-full text-gray-500"><Search size={20} /></button>
          <button className="p-2 hover:bg-gray-100 rounded-full text-gray-500"><Bell size={20} /></button>
          <button className="p-2 hover:bg-gray-100 rounded-full text-gray-500"><UserIcon size={20} /></button>
        </div>
      </header>

      <div className="max-w-5xl mx-auto px-4 py-6 flex gap-6">
        {/* Sidebar - Desktop */}
        <aside className="hidden md:block w-64 shrink-0 space-y-6">
          {/* Music Player Card */}
          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <div className="flex items-center justify-between mb-3">
              <h3 className="font-bold text-sm flex items-center gap-2">
                <Music size={16} className="text-red-600" /> BGM
              </h3>
              <button 
                onClick={togglePlay}
                className="w-8 h-8 bg-red-600 text-white rounded-full flex items-center justify-center hover:bg-red-700 transition-colors"
              >
                {isPlaying ? <Pause size={16} /> : <Play size={16} className="ml-0.5" />}
              </button>
            </div>
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                {volume === 0 ? <VolumeX size={16} className="text-gray-400" /> : <Volume2 size={16} className="text-gray-400" />}
                <input 
                  type="range" 
                  min="0" 
                  max="1" 
                  step="0.01" 
                  value={volume} 
                  onChange={(e) => setVolume(parseFloat(e.target.value))}
                  className="flex-1 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-600"
                />
              </div>
            </div>
            <p className="text-[10px] text-gray-400 mt-2 text-center italic">
              {isPlaying ? "Now Playing: Atmospheric Track" : "Music Paused"}
            </p>
          </div>

          <div className="bg-white rounded-lg border border-gray-200 overflow-hidden shadow-sm">
            <div className="p-4 bg-gray-50 border-b border-gray-200 font-bold text-sm">커뮤니티</div>
            <nav className="p-2">
              {[
                { id: 'home', label: '홈', icon: Home },
                { id: 'characters', label: '생존자 명단', icon: Users },
                { id: 'zombies', label: '좀비 도감', icon: Skull },
                { id: 'map', label: '거점 정보', icon: MapIcon },
                { id: 'board', label: '자유게시판', icon: MessageSquare },
              ].map(item => (
                <button
                  key={item.id}
                  onClick={() => { setActiveTab(item.id as any); setSelectedCharacter(null); setSelectedPost(null); }}
                  className={`w-full flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium transition-colors ${
                    activeTab === item.id ? 'bg-red-50 text-red-600' : 'text-gray-600 hover:bg-gray-50'
                  }`}
                >
                  <item.icon size={18} />
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="bg-white p-4 rounded-lg border border-gray-200 shadow-sm">
            <h3 className="font-bold text-sm mb-3">내 정보</h3>
            <div className="flex items-center gap-3 mb-4">
              <div className="w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-400">
                <UserIcon size={20} />
              </div>
              <div>
                <p className="text-sm font-bold">생존자_772</p>
                <p className="text-xs text-gray-500">청솔대 기공과</p>
              </div>
            </div>
            <button className="w-full py-2 bg-gray-100 text-gray-600 text-xs font-bold rounded hover:bg-gray-200 transition-colors">
              프로필 관리
            </button>
          </div>
        </aside>

        {/* Main Content */}
        <main className="flex-1 min-w-0">
          {renderContent()}
        </main>
      </div>

      {/* Mobile Menu Overlay */}
      <AnimatePresence>
        {isMenuOpen && (
          <>
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsMenuOpen(false)}
              className="fixed inset-0 bg-black/50 z-[60]"
            />
            <motion.div 
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              className="fixed inset-y-0 left-0 w-64 bg-white z-[70] shadow-xl p-4"
            >
              <div className="flex justify-between items-center mb-6">
                <h2 className="font-black text-red-600 italic text-xl">EVERYTIME</h2>
                <button onClick={() => setIsMenuOpen(false)}><X size={24} /></button>
              </div>
              <nav className="space-y-2">
                {[
                  { id: 'home', label: '홈', icon: Home },
                  { id: 'characters', label: '생존자 명단', icon: Users },
                  { id: 'zombies', label: '좀비 도감', icon: Skull },
                  { id: 'map', label: '거점 정보', icon: MapIcon },
                  { id: 'board', label: '자유게시판', icon: MessageSquare },
                ].map(item => (
                  <button
                    key={item.id}
                    onClick={() => { setActiveTab(item.id as any); setSelectedCharacter(null); setSelectedPost(null); setIsMenuOpen(false); }}
                    className={`w-full flex items-center gap-3 px-3 py-3 rounded-md text-base font-medium transition-colors ${
                      activeTab === item.id ? 'bg-red-50 text-red-600' : 'text-gray-600 hover:bg-gray-50'
                    }`}
                  >
                    <item.icon size={20} />
                    {item.label}
                  </button>
                ))}
              </nav>

              {/* Mobile Music Control */}
              <div className="mt-8 pt-6 border-t border-gray-100">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-sm font-bold flex items-center gap-2"><Music size={16} /> 배경음악</span>
                  <button 
                    onClick={togglePlay}
                    className="p-2 bg-red-600 text-white rounded-full"
                  >
                    {isPlaying ? <Pause size={16} /> : <Play size={16} />}
                  </button>
                </div>
                <div className="flex items-center gap-2">
                  <Volume2 size={16} className="text-gray-400" />
                  <input 
                    type="range" 
                    min="0" 
                    max="1" 
                    step="0.01" 
                    value={volume} 
                    onChange={(e) => setVolume(parseFloat(e.target.value))}
                    className="flex-1 h-1 bg-gray-200 rounded-lg appearance-none cursor-pointer accent-red-600"
                  />
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* Footer */}
      <footer className="mt-12 py-8 border-t border-gray-200 bg-white text-center text-gray-400 text-xs">
        <p>© 2026 청솔대 생존자 커뮤니티. All rights reserved.</p>
        <p className="mt-1">좀비 사태 발생 62일째. 신의 가호가 함께하기를.</p>
      </footer>
    </div>
  );
}
