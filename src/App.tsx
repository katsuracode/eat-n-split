import { useState } from 'react'
import FriendList from './components/FriendList'
import { initialFriends } from './data'
import type { FriendType } from '.'
import SplitBill from './components/SplitBill'

const App = () => {
  const [friends, setFriends] = useState(initialFriends)
  const [selectedFriend, setSelectedFriend] = useState<FriendType | null>(null)

  const handleAddFriend = (friend: FriendType) => {
    setFriends([...friends, friend])
  }

  const handleSelectFriend = (id: number) => {
    const targetFriend = friends.find((friend) => friend.id === id)

    if (targetFriend) {
      setSelectedFriend(targetFriend)
    }
  }

  const handleUpdateFriend = (updatedFriend: FriendType) => {
    setSelectedFriend(null)

    const updateFriends = friends.map((friend) => {
      if (friend.id === updatedFriend.id) {
        return updatedFriend
      } else {
        return friend
      }
    })

    setFriends(updateFriends)
  }

  const handleCloseSplitBill = () => {
    setSelectedFriend(null)
  }

  return (
    <>
      <div className="app">
        <div className="sidebar">
          <FriendList
            friends={friends}
            onAddFriend={handleAddFriend}
            onSelectFriend={handleSelectFriend}
            selectedFriend={selectedFriend}
            onCloseSplitBill={handleCloseSplitBill}
          />
        </div>
        {selectedFriend && (
          <SplitBill
            selectedFriend={selectedFriend}
            onUpdateFriend={handleUpdateFriend}
          />
        )}
      </div>
    </>
  )
}

export default App
