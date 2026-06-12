export type Locale = 'en' | 'vi';

export const translations = {
	en: {
		// Nav
		nav: {
			apply: 'Apply',
			waitlist: 'Waitlist',
			questions: 'Questions',
			brand: 'The Invitation Asia'
		},

		// Loading screen
		loading: {
			line1: 'By invitation only.',
			line2: 'Asia, 2026.',
			line3: 'Are you on the list?'
		},

		// Hero
		hero: {
			headline: 'The room everyone wishes they were invited to.',
			subline: 'The Invitation Asia is a curated private gathering for ambitious, globally-minded individuals seeking meaningful connection, extraordinary conversation, and intentional chemistry. This is not networking. It\'s room chemistry.',
			microDetail: '20 Guests · Invitation Only',
			cta: 'Request Consideration',
			scroll: 'Scroll'
		},

		// About
		about: {
			eyebrow: 'A simple belief',
			pullquote: 'The right room can change the trajectory of a life.',
			p1: 'Across Asia, there are extraordinary individuals building quietly. Founders creating meaningful companies. Creatives shaping culture. Investors seeking depth. Operators building ecosystems. Globally-minded people searching for conversations that feel increasingly rare.',
			p2: 'Most events optimize for scale. We optimize for resonance. Every gathering is intentionally curated to create an atmosphere that feels elegant, emotionally intelligent, and naturally magnetic.',
			p3: 'The Invitation Asia exists somewhere between a cultural salon, a private dinner, a modern members club, and a cinematic social experience. Not everyone is meant for the room. And that is precisely the point.'
		},

		// Who this is for
		whoFor: {
			eyebrow: 'Who This Is For',
			headline: 'For the people the room needs.',
			intro: 'This may be for you if you value depth over performance, presence over polish, and conversation over networking.',
			items: [
				'Founders building meaningful things',
				'Creatives with taste and substance',
				'Investors seeking exceptional people',
				'Operators connecting industries and ideas'
			],
			cta: 'Curated intentionally. Not publicly.'
		},

		// Who this is not for
		whoNotFor: {
			eyebrow: 'Who This Is Not For',
			headline: 'Some rooms are not built for performance.',
			items: [
				'Transactional networking',
				'Self-promotion',
				'Social performance',
				'Loud luxury',
				'Performative status'
			],
			footnote: 'The room matters.\nSo does the energy within it.'
		},

		// Stat strip
		stats: {
			guests: 'guests',
			nights: 'nights',
			room: 'room'
		},

		// What to expect
		whatToExpect: {
			eyebrow: 'What to expect',
			lines: [
				'An evening in Da Nang.',
				'Intimate dinners.',
				'Long conversations.',
				'Thoughtful introductions.',
				'No phones in the room.'
			]
		},

		// Application CTA
		cta: {
			eyebrow: 'A first gathering',
			headline: 'Compatibility isn\'t found.\nIt\'s curated.',
			body: 'A private gathering for ambitious individuals seeking meaningful connection in extraordinary rooms.',
			apply: 'Request Consideration',
			nominate: 'Nominate Someone',
			nominateHref: 'mailto:hello@theinvitationasia.com?subject=Nomination',
			waitlist: 'Join the Waitlist',
			faq: 'Read frequent questions'
		},

		// Partners
		partners: {
			eyebrow: 'Presented With',
			headline: 'The people behind the room.',
			body: 'The Invitation Asia is supported by a small number of carefully chosen partners who understand that meaningful experiences are never accidental.'
		},

		// Footer
		footer: {
			subline: 'Da Nang. 2026.',
			copyright: (year: number) => `© ${year} The Invitation Asia.`
		},

		// Apply page
		apply: {
			pageTitle: 'Request Consideration, The Invitation Asia',
			pageDescription: 'Apply to The Invitation Asia. Attendance is intentionally limited. Every application is reviewed carefully.',
			eyebrow: 'Request Consideration',
			title: 'Apply',
			titleEm: 'Apply',
			intro: 'Attendance is intentionally limited. Every application is reviewed carefully to create balanced room chemistry across industries, backgrounds, perspectives, and personalities. Selection is not based solely on titles or achievements. Presence matters. Curiosity matters. Conversation matters.',
			stepTitle: 'First,',
			stepTitleRest: 'a little about you.',
			emailQuestion: 'Where can we reach you?',
			emailPlaceholder: 'hello@example.com',
			answerPlaceholder: 'Take your time.',
			back: 'Back',
			continue: 'Continue',
			submit: 'Submit application',
			submitting: 'Submitting',
			errorEmail: 'Please enter a valid email so we can reach you.',
			errorIncomplete: 'A few answers are missing. Please scroll back and complete them.',
			errorServer: 'Something went wrong on our end. Please try again in a moment.',
			successEyebrow: 'Received',
			successHeadlineEm: 'We have received',
			successHeadlineRest: 'your application.',
			successBody: 'Applications are reviewed on a rolling basis. Due to limited capacity, not all applicants will receive invitations. Selected guests will receive a personal confirmation message with additional event details.',
			returnHome: 'Return home',
			fields: {
				fullName: 'Full name',
				preferredName: 'Preferred name',
				dob: 'Date of birth',
				city: 'What city are you based in right now?',
				contact: 'WhatsApp or Zalo',
				company: 'Company or Organization',
				role: 'Position / Role',
				website: 'Website or Portfolio',
				linkedin: 'LinkedIn',
				facebook: 'Facebook',
				instagram: 'Instagram',
				referrer: 'Who referred you? (optional)'
			},
			placeholders: {
				city: 'Da Nang, Vietnam',
				contact: '+84 912 345 678',
				website: 'https://',
				linkedin: 'linkedin.com/in/you',
				facebook: 'facebook.com/you',
				instagram: '@yourhandle'
			},
			questions: [
				'What are you currently building, exploring, or becoming?',
				'What idea, question, or topic has been occupying your mind recently?',
				'What do you value in the rooms you choose to enter?',
				'What kind of conversations energize you most?',
				'What type of people do you naturally connect well with?',
				'What makes someone unforgettable to you?',
				'How do you hope people feel after meeting you?',
				'What draws you to The Invitation Asia?',
				'Tell us something about yourself that cannot be understood through your resume or social media.',
				'Is there anything else we should know, or do you have questions for us?'
			]
		},

		// Manifesto section
		manifesto: {
			eyebrow: 'Why We Built This',
			body1: 'Modern life has made connection more accessible than ever, and meaningful connection increasingly rare.',
			body2: 'The most ambitious people often spend years building companies, careers, and identities, while quietly struggling to find environments where genuine chemistry can exist naturally.',
			list: [
				'Networking became transactional.',
				'Dating became performative.',
				'Everything became optimised, filtered, and public.'
			],
			body3: 'We wanted to create something different.',
			quote: 'The right room changes everything.',
			body4: 'Not through volume.\nNot through algorithms.\nBut through intentional curation, emotional intelligence, and the energy created when remarkable people are placed in the same environment.',
			body5: 'This is not speed dating.\nThis is not traditional networking.\nThis is a private social experience designed for people who value substance, presence, ambition, and genuine connection.',
			closing: 'Some introductions stay with you.'
		},

		// Experience section
		experience: {
			eyebrow: 'The Experience',
			steps: [
				{
					number: '01',
					title: 'Apply for Consideration',
					body: 'Every guest begins with a private application designed to help us understand not only what you do, but who you are.'
				},
				{
					number: '02',
					title: 'Intentional Review',
					body: 'We carefully review each application to curate a balanced and compatible room dynamic across personality, ambition, communication style, and energy.'
				},
				{
					number: '03',
					title: 'Private Invitation',
					body: 'Selected guests receive a private invitation with event details, timing, and preparation guidance.'
				},
				{
					number: '04',
					title: 'The Gathering',
					body: 'An intimate evening designed around thoughtful introductions, elevated conversation, refined hospitality, and meaningful interaction.'
				},
				{
					number: '05',
					title: 'Beyond the Evening',
					body: 'Some connections evolve into friendships, collaborations, partnerships, or simply unforgettable conversations.'
				}
			]
		},

		// Curators section
		curators: {
			eyebrow: 'The Curators Behind The Room',
			intro: 'The Invitation Asia is built by founders, operators, and curators who believe extraordinary relationships begin with extraordinary environments. Designed at the intersection of culture, ambition, emotional intelligence, and hospitality, every detail of the experience is intentionally crafted, from the guest dynamic to the atmosphere of the room itself.',
			team: [
				{
					name: 'Celeste Dayot',
					title: 'Founder, Chief Experience Officer and Curator',
					bio: 'Celeste leads the brand vision, guest experience, membership philosophy, and emotional architecture behind The Invitation Asia. From curation strategy to storytelling and atmosphere, she shapes the brand\'s identity and feeling, designing experiences centered on chemistry, presence, and meaningful human connection.'
				},
				{
					name: 'Ami Ho',
					title: 'Founder, Managing Director',
					bio: 'Ami leads strategic partnerships, business development, and long-term growth for The Invitation Asia. With deep roots in Vietnam\'s business landscape, she oversees the operational and strategic infrastructure behind the experience while cultivating meaningful local and regional relationships.'
				},
				{
					name: 'Vy Dang',
					title: 'Business Development and Operations Manager',
					bio: 'Vy supports partnerships, operational coordination, and guest experience logistics across The Invitation Asia. She helps ensure each gathering runs with intention, precision, and seamless hospitality from beginning to end.'
				}
			]
		},

		// FAQ page
		faq: {
			pageTitle: 'Questions, The Invitation Asia',
			pageDescription: 'Answers to common questions about The Invitation Asia. Who attends, how selection works, where and when, and what attendance involves.',
			eyebrow: 'Questions',
			titleEm: 'Questions',
			titleRest: '',
			subtext: 'A few things worth knowing before entering the room.',
			footnote: 'For anything else, write to us at',
			closingLine: 'Not everything meaningful happens publicly.',
			items: [
				{
					q: 'Is this a dating event?',
					a: 'No. The Invitation Asia is a curated private social experience designed around meaningful connection, chemistry, and conversation. Meaningful personal connection may naturally emerge, but the experience itself is centered on human compatibility, intentional environments, and extraordinary room dynamics.'
				},
				{
					q: 'Who attends?',
					a: 'Our guests include founders, creatives, operators, investors, hospitality leaders, designers, cultural thinkers, and globally-minded individuals seeking more intentional social environments. While many guests come from ambitious and high-performing backgrounds, what matters most is depth, presence, emotional intelligence, and the ability to contribute meaningfully to the room.'
				},
				{
					q: 'Why is there an application process?',
					a: 'Intentional rooms require intentional curation. Every guest contributes to the atmosphere, chemistry, conversational dynamic, and overall energy of the experience. The application process helps us curate a balanced room across personalities, communication styles, perspectives, and ambition.'
				},
				{
					q: 'How are guests selected?',
					a: 'Applications are reviewed individually with attention to communication style, energy, values, emotional intelligence, and compatibility within the room. We do not select the most impressive people. We select the most compatible ones.'
				},
				{
					q: 'Why is the experience private?',
					a: 'Privacy creates a different quality of interaction. It allows guests to be more present, more open, and more authentic, without the pressure of performance, public validation, or mass-event culture.'
				},
				{
					q: 'Is this only for people in business?',
					a: 'No. While many guests are founders, operators, creatives, and investors, we also welcome individuals from hospitality, design, culture, media, wellness, and other fields who bring depth, perspective, curiosity, and presence into the room.'
				},
				{
					q: 'Can I nominate someone?',
					a: 'Yes. We welcome thoughtful nominations for individuals who align with the spirit, energy, and philosophy of The Invitation Asia.'
				},
				{
					q: 'Can I bring someone with me?',
					a: 'Attendance is individually curated and approved in advance. If you would like someone to be considered, we encourage submitting a thoughtful nomination.'
				},
				{
					q: 'Are phones allowed?',
					a: 'We encourage presence over performance. Some gatherings may include limited or no-phone moments in order to preserve intimacy, attention, and the quality of conversation within the room.'
				},
				{
					q: 'Will photography be taken?',
					a: 'The Invitation Asia is designed around presence, privacy, and authentic interaction. While limited editorial photography may occasionally be captured for brand documentation, the atmosphere of the room will always be prioritised over content creation.'
				},
				{
					q: 'How many guests attend each gathering?',
					a: 'Each experience is intentionally limited to approximately 20 guests in order to preserve intimacy, conversational quality, and meaningful interaction.'
				},
				{
					q: 'Where are gatherings held?',
					a: 'Gatherings are hosted in carefully selected venues across Asia, including private dining spaces, cultural venues, and boutique hospitality environments designed to encourage meaningful conversation and connection.'
				},
				{
					q: 'Is there a dress code?',
					a: 'We encourage elegant, intentional dressing that reflects the atmosphere of the evening. Refined. Effortless. Thoughtful.'
				},
				{
					q: 'How much does the experience cost?',
					a: 'Pricing varies depending on the format, venue, and nature of the gathering. Selected guests will receive full details upon invitation.'
				},
				{
					q: 'What happens after I apply?',
					a: 'Applications are reviewed carefully and individually. Selected guests will receive a private invitation with event details, next steps, and gathering information.'
				}
			]
		}
	},

	vi: {
		// Nav
		nav: {
			apply: 'Ứng tuyển',
			waitlist: 'Danh sách chờ',
			questions: 'Câu hỏi',
			brand: 'The Invitation Asia'
		},

		// Loading screen
		loading: {
			line1: 'Chỉ dành cho người được mời.',
			line2: 'Châu Á, 2026.',
			line3: 'Bạn có trong danh sách không?'
		},

		// Hero
		hero: {
			headline: 'Căn phòng mà ai cũng ao ước được mời vào.',
			subline: 'The Invitation Asia là một buổi tụ họp riêng tư được tuyển chọn dành cho những cá nhân tham vọng, có tư duy toàn cầu đang tìm kiếm sự kết nối có ý nghĩa, cuộc trò chuyện phi thường và hóa học có chủ đích. Đây không phải là kết nối. Đây là hóa học của căn phòng.',
			microDetail: '20 Khách · Chỉ theo lời mời',
			cta: 'Yêu cầu xem xét',
			scroll: 'Cuộn xuống'
		},

		// About
		about: {
			eyebrow: 'Một niềm tin đơn giản',
			pullquote: 'Đúng căn phòng có thể thay đổi quỹ đạo của một cuộc đời.',
			p1: 'Khắp châu Á, có những cá nhân phi thường đang lặng lẽ xây dựng. Những nhà sáng lập tạo ra các công ty có ý nghĩa. Những người sáng tạo định hình văn hóa. Những nhà đầu tư tìm kiếm chiều sâu. Những người vận hành xây dựng hệ sinh thái. Những người có tư duy toàn cầu đang tìm kiếm những cuộc trò chuyện ngày càng hiếm.',
			p2: 'Hầu hết các sự kiện tối ưu hóa theo quy mô. Chúng tôi tối ưu hóa theo sự cộng hưởng. Mỗi buổi tụ họp được tuyển chọn có chủ đích để tạo ra một bầu không khí thanh lịch, tinh tế về cảm xúc và tự nhiên thu hút.',
			p3: 'The Invitation Asia tồn tại ở đâu đó giữa một salon văn hóa, một bữa tối riêng tư, một câu lạc bộ thành viên hiện đại và một trải nghiệm xã hội điện ảnh. Không phải ai cũng được sinh ra cho căn phòng này. Và đó chính xác là điểm mấu chốt.'
		},

		// Who this is for
		whoFor: {
			eyebrow: 'Dành Cho Ai',
			headline: 'Dành cho những người mà căn phòng cần.',
			intro: 'Điều này có thể dành cho bạn nếu bạn coi trọng chiều sâu hơn màn trình diễn, sự hiện diện hơn vẻ ngoài, và trò chuyện hơn kết nối.',
			items: [
				'Những nhà sáng lập đang xây dựng điều có ý nghĩa',
				'Những người sáng tạo có gu và chiều sâu',
				'Những nhà đầu tư tìm kiếm những người xuất sắc',
				'Những người vận hành kết nối các ngành và ý tưởng'
			],
			cta: 'Tuyển chọn có chủ đích. Không công khai.'
		},

		// Who this is not for
		whoNotFor: {
			eyebrow: 'Không Dành Cho Ai',
			headline: 'Một số căn phòng không được xây dựng cho màn trình diễn.',
			items: [
				'Kết nối giao dịch',
				'Tự quảng cáo',
				'Màn trình diễn xã hội',
				'Xa xỉ ồn ào',
				'Địa vị phô trương'
			],
			footnote: 'Căn phòng quan trọng.\nNăng lượng bên trong nó cũng vậy.'
		},

		// Stat strip
		stats: {
			guests: 'khách',
			nights: 'đêm',
			room: 'phòng'
		},

		// What to expect
		whatToExpect: {
			eyebrow: 'Những gì sẽ diễn ra',
			lines: [
				'Một buổi tối tại Đà Nẵng.',
				'Những bữa tối thân mật.',
				'Những cuộc trò chuyện dài.',
				'Những giới thiệu chu đáo.',
				'Không điện thoại trong phòng.'
			]
		},

		// Application CTA
		cta: {
			eyebrow: 'Buổi tụ họp đầu tiên',
			headline: 'Sự tương hợp không được tìm thấy.\nNó được tuyển chọn.',
			body: 'Một buổi tụ họp riêng tư dành cho những cá nhân tham vọng đang tìm kiếm sự kết nối có ý nghĩa trong những căn phòng phi thường.',
			apply: 'Yêu cầu xem xét',
			nominate: 'Đề cử ai đó',
			nominateHref: 'mailto:hello@theinvitationasia.com?subject=Nomination',
			waitlist: 'Tham gia danh sách chờ',
			faq: 'Đọc câu hỏi thường gặp'
		},

		// Partners
		partners: {
			eyebrow: 'Được Trình Bày Cùng',
			headline: 'Những người đứng sau căn phòng.',
			body: 'The Invitation Asia được hỗ trợ bởi một số đối tác được lựa chọn cẩn thận, những người hiểu rằng những trải nghiệm có ý nghĩa không bao giờ là ngẫu nhiên.'
		},

		// Footer
		footer: {
			subline: 'Đà Nẵng. 2026.',
			copyright: (year: number) => `© ${year} The Invitation Asia.`
		},

		// Apply page
		apply: {
			pageTitle: 'Yêu cầu xem xét, The Invitation Asia',
			pageDescription: 'Đăng ký tham dự The Invitation Asia. Số lượng tham dự có chủ đích giới hạn. Mỗi đơn đăng ký được xem xét cẩn thận.',
			eyebrow: 'Yêu cầu xem xét',
			title: 'Đăng ký',
			titleEm: 'Đăng ký',
			intro: 'Số lượng tham dự có chủ đích giới hạn. Mỗi đơn đăng ký được xem xét cẩn thận để tạo ra sự cân bằng trong phòng giữa các ngành, nền tảng, quan điểm và cá tính. Việc lựa chọn không chỉ dựa trên danh hiệu hay thành tích. Sự hiện diện quan trọng. Sự tò mò quan trọng. Cuộc trò chuyện quan trọng.',
			stepTitle: 'Trước tiên,',
			stepTitleRest: 'một chút về bạn.',
			emailQuestion: 'Chúng tôi có thể liên hệ với bạn ở đâu?',
			emailPlaceholder: 'hello@example.com',
			answerPlaceholder: 'Hãy từ từ suy nghĩ.',
			back: 'Quay lại',
			continue: 'Tiếp tục',
			submit: 'Gửi đơn đăng ký',
			submitting: 'Đang gửi',
			errorEmail: 'Vui lòng nhập email hợp lệ để chúng tôi có thể liên hệ với bạn.',
			errorIncomplete: 'Một số câu trả lời còn thiếu. Vui lòng cuộn lại và hoàn thành chúng.',
			errorServer: 'Đã xảy ra lỗi từ phía chúng tôi. Vui lòng thử lại sau.',
			successEyebrow: 'Đã nhận',
			successHeadlineEm: 'Chúng tôi đã nhận được',
			successHeadlineRest: 'đơn đăng ký của bạn.',
			successBody: 'Các đơn đăng ký được xem xét liên tục. Do số lượng có hạn, không phải tất cả người đăng ký đều nhận được lời mời. Những khách được chọn sẽ nhận được tin nhắn xác nhận cá nhân cùng thông tin chi tiết về sự kiện.',
			returnHome: 'Trở về trang chủ',
			fields: {
				fullName: 'Họ và tên',
				preferredName: 'Tên ưa thích',
				dob: 'Ngày sinh',
				city: 'Bạn đang sống ở thành phố nào?',
				contact: 'WhatsApp hoặc Zalo',
				company: 'Công ty hoặc Tổ chức',
				role: 'Chức vụ / Vai trò',
				website: 'Trang web hoặc Portfolio',
				linkedin: 'LinkedIn',
				facebook: 'Facebook',
				instagram: 'Instagram',
				referrer: 'Ai đã giới thiệu bạn? (tùy chọn)'
			},
			placeholders: {
				city: 'Đà Nẵng, Việt Nam',
				contact: '+84 912 345 678',
				website: 'https://',
				linkedin: 'linkedin.com/in/ban',
				facebook: 'facebook.com/ban',
				instagram: '@tênhandle'
			},
			questions: [
				'Bạn đang xây dựng, khám phá hoặc trở thành điều gì hiện tại?',
				'Ý tưởng, câu hỏi hoặc chủ đề nào đang chiếm lĩnh tâm trí bạn gần đây?',
				'Bạn coi trọng điều gì trong những căn phòng bạn chọn để bước vào?',
				'Những cuộc trò chuyện nào mang lại cho bạn nhiều năng lượng nhất?',
				'Bạn thường kết nối tốt với những người như thế nào?',
				'Điều gì khiến ai đó trở nên khó quên đối với bạn?',
				'Bạn mong muốn mọi người cảm thấy thế nào sau khi gặp bạn?',
				'Điều gì thu hút bạn đến với The Invitation Asia?',
				'Hãy kể cho chúng tôi nghe điều gì đó về bạn mà không thể hiểu qua CV hoặc mạng xã hội của bạn.',
				'Có điều gì khác chúng tôi nên biết, hoặc bạn có câu hỏi gì không?'
			]
		},

		// Manifesto section
		manifesto: {
			eyebrow: 'Tại Sao Chúng Tôi Xây Dựng Điều Này',
			body1: 'Cuộc sống hiện đại đã làm cho kết nối trở nên dễ tiếp cận hơn bao giờ hết, và kết nối có ý nghĩa ngày càng hiếm hoi.',
			body2: 'Những người tham vọng nhất thường dành nhiều năm xây dựng công ty, sự nghiệp và bản sắc, trong khi âm thầm vật lộn để tìm kiếm những môi trường nơi hóa học thực sự có thể tồn tại tự nhiên.',
			list: [
				'Kết nối trở nên giao dịch.',
				'Hẹn hò trở nên trình diễn.',
				'Mọi thứ đều được tối ưu hóa, lọc và công khai.'
			],
			body3: 'Chúng tôi muốn tạo ra điều gì đó khác biệt.',
			quote: 'Đúng căn phòng thay đổi tất cả.',
			body4: 'Không phải qua khối lượng.\nKhông phải qua thuật toán.\nMà qua sự tuyển chọn có chủ đích, trí tuệ cảm xúc, và năng lượng được tạo ra khi những người phi thường được đặt trong cùng một môi trường.',
			body5: 'Đây không phải hẹn hò tốc độ.\nĐây không phải kết nối truyền thống.\nĐây là một trải nghiệm xã hội riêng tư được thiết kế cho những người coi trọng bản chất, sự hiện diện, tham vọng và kết nối thực sự.',
			closing: 'Một số giới thiệu sẽ ở lại với bạn mãi mãi.'
		},

		// Experience section
		experience: {
			eyebrow: 'Trải Nghiệm',
			steps: [
				{
					number: '01',
					title: 'Đăng Ký Xem Xét',
					body: 'Mỗi khách bắt đầu với đơn đăng ký riêng tư được thiết kế để giúp chúng tôi hiểu không chỉ bạn làm gì, mà còn bạn là ai.'
				},
				{
					number: '02',
					title: 'Xem Xét Có Chủ Đích',
					body: 'Chúng tôi xem xét cẩn thận từng đơn đăng ký để tuyển chọn một động lực phòng cân bằng và tương thích trên tính cách, tham vọng, phong cách giao tiếp và năng lượng.'
				},
				{
					number: '03',
					title: 'Lời Mời Riêng Tư',
					body: 'Những khách được chọn nhận được lời mời riêng tư với thông tin sự kiện, thời gian và hướng dẫn chuẩn bị.'
				},
				{
					number: '04',
					title: 'Buổi Tụ Họp',
					body: 'Một buổi tối thân mật được thiết kế xung quanh những giới thiệu chu đáo, cuộc trò chuyện nâng cao, sự hiếu khách tinh tế và tương tác có ý nghĩa.'
				},
				{
					number: '05',
					title: 'Sau Buổi Tối',
					body: 'Một số kết nối phát triển thành tình bạn, hợp tác, quan hệ đối tác, hoặc đơn giản là những cuộc trò chuyện khó quên.'
				}
			]
		},

		// Curators section
		curators: {
			eyebrow: 'Những Người Tuyển Chọn Đứng Sau Căn Phòng',
			intro: 'The Invitation Asia được xây dựng bởi các nhà sáng lập, người vận hành và người tuyển chọn tin rằng những mối quan hệ phi thường bắt đầu từ những môi trường phi thường. Được thiết kế tại giao điểm của văn hóa, tham vọng, trí tuệ cảm xúc và sự hiếu khách, mọi chi tiết của trải nghiệm đều được tạo ra có chủ đích.',
			team: [
				{
					name: 'Celeste Dayot',
					title: 'Nhà Sáng Lập, Giám Đốc Trải Nghiệm và Tuyển Chọn',
					bio: 'Celeste dẫn dắt tầm nhìn thương hiệu, trải nghiệm khách, triết lý thành viên và kiến trúc cảm xúc đằng sau The Invitation Asia. Từ chiến lược tuyển chọn đến kể chuyện và bầu không khí, cô định hình bản sắc và cảm xúc của thương hiệu.'
				},
				{
					name: 'Ami Ho',
					title: 'Nhà Sáng Lập, Giám Đốc Điều Hành',
					bio: 'Ami dẫn dắt quan hệ đối tác chiến lược, phát triển kinh doanh và tăng trưởng dài hạn cho The Invitation Asia. Với nền tảng sâu trong môi trường kinh doanh Việt Nam, cô giám sát cơ sở hạ tầng vận hành và chiến lược.'
				},
				{
					name: 'Vy Dang',
					title: 'Quản Lý Phát Triển Kinh Doanh và Vận Hành',
					bio: 'Vy hỗ trợ quan hệ đối tác, phối hợp vận hành và logistics trải nghiệm khách trên toàn The Invitation Asia. Cô giúp đảm bảo mỗi buổi tụ họp diễn ra với sự chủ đích, chính xác và sự hiếu khách liền mạch.'
				}
			]
		},

		// FAQ page
		faq: {
			pageTitle: 'Câu hỏi, The Invitation Asia',
			pageDescription: 'Giải đáp các câu hỏi thường gặp về The Invitation Asia.',
			eyebrow: 'Câu hỏi',
			titleEm: 'Câu hỏi',
			titleRest: '',
			subtext: 'Một vài điều đáng biết trước khi bước vào phòng.',
			footnote: 'Với bất kỳ điều gì khác, hãy viết cho chúng tôi tại',
			closingLine: 'Không phải mọi điều có ý nghĩa đều xảy ra công khai.',
			items: [
				{
					q: 'Đây có phải là sự kiện hẹn hò không?',
					a: 'Không. The Invitation Asia là một trải nghiệm xã hội riêng tư được tuyển chọn xung quanh kết nối, hóa học và cuộc trò chuyện có ý nghĩa. Kết nối cá nhân có ý nghĩa có thể tự nhiên nảy sinh, nhưng bản thân trải nghiệm được tập trung vào sự tương hợp của con người, môi trường có chủ đích và động lực phòng phi thường.'
				},
				{
					q: 'Ai tham dự?',
					a: 'Khách của chúng tôi bao gồm các nhà sáng lập, người sáng tạo, người vận hành, nhà đầu tư, lãnh đạo khách sạn, nhà thiết kế, nhà tư tưởng văn hóa và những cá nhân có tư duy toàn cầu đang tìm kiếm môi trường xã hội có chủ đích hơn.'
				},
				{
					q: 'Tại sao có quy trình đăng ký?',
					a: 'Những căn phòng có chủ đích đòi hỏi sự tuyển chọn có chủ đích. Mỗi khách đóng góp vào bầu không khí, hóa học, động lực trò chuyện và năng lượng tổng thể của trải nghiệm.'
				},
				{
					q: 'Khách được chọn như thế nào?',
					a: 'Đơn đăng ký được xem xét riêng lẻ với sự chú ý đến phong cách giao tiếp, năng lượng, giá trị, trí tuệ cảm xúc và sự tương thích trong phòng. Chúng tôi không chọn những người ấn tượng nhất. Chúng tôi chọn những người tương thích nhất.'
				},
				{
					q: 'Tại sao trải nghiệm lại riêng tư?',
					a: 'Sự riêng tư tạo ra một chất lượng tương tác khác. Nó cho phép khách hiện diện hơn, cởi mở hơn và xác thực hơn, không có áp lực trình diễn hoặc văn hóa sự kiện đại chúng.'
				},
				{
					q: 'Đây có chỉ dành cho người trong kinh doanh không?',
					a: 'Không. Trong khi nhiều khách là nhà sáng lập, người vận hành, người sáng tạo và nhà đầu tư, chúng tôi cũng chào đón các cá nhân từ khách sạn, thiết kế, văn hóa, truyền thông, sức khỏe và các lĩnh vực khác.'
				},
				{
					q: 'Tôi có thể đề cử ai đó không?',
					a: 'Có. Chúng tôi chào đón những đề cử chu đáo cho những cá nhân phù hợp với tinh thần và triết lý của The Invitation Asia.'
				},
				{
					q: 'Tôi có thể mang theo người không?',
					a: 'Việc tham dự được tuyển chọn và phê duyệt riêng lẻ trước. Nếu bạn muốn ai đó được xem xét, chúng tôi khuyến khích gửi đề cử chu đáo.'
				},
				{
					q: 'Điện thoại có được phép không?',
					a: 'Chúng tôi khuyến khích sự hiện diện hơn trình diễn. Một số buổi tụ họp có thể bao gồm những khoảnh khắc giới hạn hoặc không có điện thoại.'
				},
				{
					q: 'Sẽ có chụp ảnh không?',
					a: 'The Invitation Asia được thiết kế xung quanh sự hiện diện, sự riêng tư và tương tác xác thực. Mặc dù đôi khi có thể có ảnh chỉnh sửa giới hạn cho tài liệu thương hiệu, bầu không khí của phòng sẽ luôn được ưu tiên hơn việc tạo nội dung.'
				},
				{
					q: 'Mỗi buổi tụ họp có bao nhiêu khách?',
					a: 'Mỗi trải nghiệm được giới hạn có chủ đích khoảng 20 khách để bảo tồn sự thân mật, chất lượng trò chuyện và tương tác có ý nghĩa.'
				},
				{
					q: 'Buổi tụ họp được tổ chức ở đâu?',
					a: 'Các buổi tụ họp được tổ chức tại các địa điểm được lựa chọn cẩn thận trên khắp châu Á, bao gồm không gian ăn tối riêng tư, địa điểm văn hóa và môi trường khách sạn boutique.'
				},
				{
					q: 'Có quy định trang phục không?',
					a: 'Chúng tôi khuyến khích trang phục thanh lịch, có chủ đích phản ánh bầu không khí của buổi tối. Tinh tế. Duyên dáng. Chu đáo.'
				},
				{
					q: 'Trải nghiệm có giá bao nhiêu?',
					a: 'Giá cả thay đổi tùy thuộc vào hình thức, địa điểm và tính chất của buổi tụ họp. Khách được chọn sẽ nhận được thông tin đầy đủ khi được mời.'
				},
				{
					q: 'Điều gì xảy ra sau khi tôi đăng ký?',
					a: 'Đơn đăng ký được xem xét cẩn thận và riêng lẻ. Những khách được chọn sẽ nhận được lời mời riêng tư với thông tin chi tiết về sự kiện, các bước tiếp theo và thông tin về buổi tụ họp.'
				}
			]
		}
	}
} as const;

export type Translations = typeof translations.en;
