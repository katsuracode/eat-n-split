import type React from 'react'
import { useState } from 'react'
import type { FriendType } from '..'
import Friend from './Friend'

type FriendListProps = {
  friends: FriendType[]
  onAddFriend: (friend: FriendType) => void
  onSelectFriend: (id: number) => void
  selectedFriend: FriendType | null
  onCloseSplitBill: () => void
}

const FriendList = ({
  friends,
  onAddFriend,
  onSelectFriend,
  selectedFriend,
  onCloseSplitBill,
}: FriendListProps) => {
  const [name, setName] = useState('')
  const [showAddFriend, setShowAddFriend] = useState(false)

  const handleAddFriend = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault()

    if (name === '' || friends.find((friend) => friend.name === name)) {
      return
    }

    const id = Math.abs(Math.random() * 100)
    const newFriend: FriendType = {
      id,
      name,
      image: `https://i.pravatar.cc/48?u=${id}`,
      balance: 0,
    }

    onAddFriend(newFriend)

    setName('')
    setShowAddFriend(false)
  }

  return (
    <>
      <ul>
        {friends.map((friend) => (
          <Friend
            friend={friend}
            onSelectFriend={onSelectFriend}
            selectedFriend={selectedFriend}
            onCloseSplitBill={onCloseSplitBill}
            key={friend.id}
          />
        ))}
        {!showAddFriend && (
          <li>
            <button
              className="button"
              onClick={() => setShowAddFriend(!showAddFriend)}
            >
              Add Friend
            </button>
          </li>
        )}
      </ul>
      {showAddFriend && (
        <>
          <form
            onSubmit={(e) => handleAddFriend(e)}
            className="form-add-friend"
          >
            <label htmlFor="name">👫 Friend Name</label>
            <input
              type="text"
              name="name"
              placeholder="Name"
              onChange={(e) => setName(e.target.value)}
              value={name}
            />

            <label htmlFor="image">🖼️ Image URL</label>
            <input
              type="text"
              name="image"
              placeholder="https://i.pravatar.cc/48"
              disabled
            />
            <button className="button">Add</button>
          </form>
          <button
            className="button"
            onClick={() => setShowAddFriend(!showAddFriend)}
          >
            Close
          </button>
        </>
      )}
    </>
  )
}

export default FriendList
