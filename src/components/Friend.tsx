import type { FriendType } from '..'

type FriendProps = {
  friend: FriendType
  onSelectFriend: (id: number) => void
  selectedFriend: FriendType | null
  onCloseSplitBill: () => void
}

const Friend = ({
  friend,
  onSelectFriend,
  selectedFriend,
  onCloseSplitBill,
}: FriendProps) => {
  return (
    <li>
      <img src={friend.image} alt={friend.name} />
      <h3>{friend.name}</h3>
      <p
        className={
          friend.balance < 0 ? 'red' : friend.balance > 0 ? 'green' : ''
        }
      >
        {friend.balance < 0 &&
          `You owe ${friend.name} ${Math.abs(friend.balance)}€`}
        {friend.balance > 0 && `${friend.name} owes you ${friend.balance}€`}
        {friend.balance === 0 && `You and ${friend.name} are even`}
      </p>
      {(selectedFriend === null || friend.id !== selectedFriend.id) && (
        <button className="button" onClick={() => onSelectFriend(friend.id)}>
          Select
        </button>
      )}
      {selectedFriend !== null && friend.id === selectedFriend.id && (
        <button className="button" onClick={onCloseSplitBill}>
          Close
        </button>
      )}
    </li>
  )
}

export default Friend
