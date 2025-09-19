import { tweetsData } from "./data.js"
import { v4 as uuidv4 } from 'https://jspm.dev/uuid';

document.addEventListener('click', function(e){
    if(e.target.dataset.like){
        handleLikeClick(e.target.dataset.like)
    }
    else if(e.target.dataset.retweet){
        handleRetweetClick(e.target.dataset.retweet)
    }
    else if(e.target.dataset.reply){
        handleReplyClick(e.target.dataset.reply)
    }
    else if(e.target.id==="publish-btn"){
        handlePublishBtnClick()
    }
    else if(e.target.dataset.delete){
        handleDeleteClick(e.target.dataset.delete)
    }
    else if(e.target.dataset.deletereply){
        handleDeleteClick(e.target.dataset.deletereply, e.target.dataset.replyid)
    }

    else if(e.target.dataset.replytweet){
        const replyId = e.target.dataset.replytweet
        const replyInput = document.getElementById(`replytweet-${replyId}`)

        if (replyInput && replyInput.value){
            let tweetObj = getTargetTweet(replyId)
            let tweetReply = {
                handle: `@Lizzy 🌼`,
                profilePic: `assets/lizzy-square.png`,
                tweetText: replyInput.value,
                uuid: uuidv4(),
            }
            tweetObj.replies.unshift(tweetReply)
            replyInput.value = ''
            render()
            document.getElementById(`replies-${replyId}`).classList.remove('hidden')
        }

    }
})



function handleDeleteClick(tweetId, replyId){
    tweetsData.forEach(function(tweet, i){
        if(tweet.uuid === tweetId && !replyId){
            tweetsData.splice(i, 1)
        }

        if(replyId){
            tweet.replies.forEach(function(reply, j){
                if(reply.uuid === replyId){
                    tweet.replies.splice(j, 1)
                }
            })
        }
    })
    render()
    if(replyId){
        const repliesEl = document.getElementById(`replies-${tweetId}`)
        if(repliesEl){
            repliesEl.classList.remove("hidden")
        }
    }

}



function getTargetTweet(tweetId){
    const targetTweetObj = tweetsData.filter(function(tweet){
        return tweet.uuid === tweetId
    }) 
    return targetTweetObj[0]
}

function handleLikeClick(tweetId){
    const targetTweetObj = tweetsData.filter(function(tweet){
        return tweet.uuid === tweetId
    })[0]

    if(targetTweetObj.isLiked){
        targetTweetObj.likes--
    }
    else
    {
        targetTweetObj.likes++
    }
        targetTweetObj.isLiked = !targetTweetObj.isLiked
        render()
}

function handleRetweetClick(tweetId){
    const targetTweetObj = tweetsData.filter(function(tweet){
        return tweet.uuid === tweetId
    })[0]

    if(targetTweetObj.isRetweeted){
        targetTweetObj.retweets--
    }
    else{
        targetTweetObj.retweets++
    }
        targetTweetObj.isRetweeted = !targetTweetObj.isRetweeted
        render()
}

function handleReplyClick(replyId){
    document.getElementById(`replies-${replyId}`).classList.toggle('hidden')
}

function handlePublishBtnClick(){
    const tweetInput = document.getElementById('tweet-input')

    if(tweetInput.value){
        tweetsData.unshift(
            {
            handle: `@Lizzy 🌼`,
            profilePic: `assets/lizzy-square.png`,
            likes: 0,
            retweets: 0,
            tweetText: tweetInput.value,
            replies: [],
            isLiked: false,
            isRetweeted: false,
            uuid: uuidv4(),
            }
        )
        render()
        tweetInput.value = ''
    }
}

function getFeedHtml(){
let feedHtml = ''

tweetsData.forEach(function(tweet){

let likeIconClass = ''
    if(tweet.isLiked){
        likeIconClass = 'liked'
    }
let retweetIconClass = ''
    if(tweet.isRetweeted){
        retweetIconClass = 'retweeted'
    }

let repliesHtml = ''
    if(tweet.replies.length > 0){
        tweet.replies.forEach(function(reply){
            repliesHtml +=
            `<div class="tweet">
                    <div class ="tweet-inner indent">
                        <img src="${reply.profilePic}" class="profile-pic" >
                        <div class="tweet-text">
                            <p class="handle">${reply.handle}</p>
                            <p>${reply.tweetText}</p>                   
                        </div>
                        <i class="fa-solid fa-trash icon" data-deletereply="${tweet.uuid}" data-replyid="${reply.uuid}"></i>
                    </div>             
            </div>`
        })
    }

    feedHtml += `
                <div class="tweet">
                    <div class ="tweet-inner">
                        <img src="${tweet.profilePic}" class="profile-pic" >
                        <div class="tweet-text">
                            <p class="handle">${tweet.handle}</p>
                            <p>${tweet.tweetText}</p>
                            <div class="tweet-details">
                                 <div class="tweet-detail">
                                    <span class="tweet-icon">
                                        <i class="fa-solid fa-comment" data-reply="${tweet.uuid}" ></i>
                                        ${tweet.replies.length}
                                    </span>
                                </div>      
                                <div class="tweet-detail">
                                    <span class="tweet-icon">
                                         <i class="fa-solid fa-star ${likeIconClass}" data-like="${tweet.uuid}"></i>
                                        ${tweet.likes}
                                    </span>
                                </div >
                                <div class="tweet-detail">
                                    <span class="tweet-icon">
                                        <i class="fa-solid fa-wand-magic-sparkles ${retweetIconClass}" data-retweet="${tweet.uuid}"></i>
                                        ${tweet.retweets}
                                    </span>
                                </div> 
                                <span class="tweet-icon">
                                    <i class="fa-solid fa-trash" data-delete="${tweet.uuid}"></i>
                                </span>                                              
                            </div>
                        </div>
                    </div>
                    <div class="hidden" id="replies-${tweet.uuid}">
                        <div class="inner-container">
                            <div class="input-area indent">
                                <div class="input-area-inner">
                                    <img class="profile-pic" src="assets/lizzy-square.png">
                                    <textarea placeholder="Any thoughts?" id="replytweet-${tweet.uuid}"  class="reply-textarea"></textarea>
                                </div>
                                <i class="fa-solid fa-reply icon" data-replytweet="${tweet.uuid}"></i>
                            </div>
                        </div>
                    ${repliesHtml}
                    </div>               
                </div>`
})
    return feedHtml
}

function render(){
    document.getElementById('feed').innerHTML = getFeedHtml()
}

render()