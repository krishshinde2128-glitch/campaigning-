import random

rows = 8
cols = 6
words = ["VAISHIVI", "LEADER", "KIND", "WITTY", "WARM", "DAGOAT", "STRONG", "SMART", "BOLD"]

# Total letters = 8 + 6 + 4 + 5 + 4 + 6 + 6 + 5 + 4 = 48
# Exactly equal to rows * cols.

def solve():
    board = [['' for _ in range(cols)] for _ in range(rows)]
    word_paths = {}

    def get_neighbors(r, c):
        neighbors = []
        for dr in [-1, 0, 1]:
            for dc in [-1, 0, 1]:
                if dr == 0 and dc == 0:
                    continue
                nr, nc = r + dr, c + dc
                if 0 <= nr < rows and 0 <= nc < cols:
                    neighbors.append((nr, nc))
        return neighbors

    def backtrack(word_idx, char_idx, curr_r, curr_c):
        if word_idx == len(words):
            return True
        
        word = words[word_idx]
        
        # If starting a new word
        if char_idx == 0:
            for r in range(rows):
                for c in range(cols):
                    if board[r][c] == '':
                        # Check spangram condition: must touch two opposite edges
                        # If word is VAISHIVI, we could enforce it but let's just find ANY valid packing first,
                        # since VAISHIVI is 8 letters, if it touches top and bottom (distance 7), it must go straight?
                        # Wait, distance between top and bottom is 7 steps (0 to 7). It requires 8 letters to go from top to bottom (row 0 to row 7).
                        # Let's see if we can just enforce it later or just find ANY packing.
                        # NYT Strands spangrams touch opposite edges. 6 columns means left to right is 0 to 5 (6 letters). 8 rows means top to bottom is 0 to 7 (8 letters).
                        # So VAISHIVI (8 letters) can easily go from top to bottom!
                        board[r][c] = word[0]
                        word_paths[word] = [(r, c)]
                        if backtrack(word_idx, 1, r, c):
                            return True
                        board[r][c] = ''
                        del word_paths[word]
            return False
            
        else:
            for nr, nc in get_neighbors(curr_r, curr_c):
                if board[nr][nc] == '':
                    board[nr][nc] = word[char_idx]
                    word_paths[word].append((nr, nc))
                    
                    if char_idx == len(word) - 1:
                        if backtrack(word_idx + 1, 0, -1, -1):
                            return True
                    else:
                        if backtrack(word_idx, char_idx + 1, nr, nc):
                            return True
                            
                    board[nr][nc] = ''
                    word_paths[word].pop()
            return False

    if backtrack(0, 0, -1, -1):
        print("Found solution:")
        for r in range(rows):
            print(" ".join(board[r]))
        print("Paths:", word_paths)
    else:
        print("No solution found.")

solve()
