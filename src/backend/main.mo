import Map "mo:core/Map";
import Order "mo:core/Order";
import Array "mo:core/Array";
import Text "mo:core/Text";
import Iter "mo:core/Iter";
import Nat "mo:core/Nat";
import Runtime "mo:core/Runtime";

actor {
  module Game {
    public func compare(game1 : Game, game2 : Game) : Order.Order {
      Text.compare(game1.name, game2.name);
    };
  };

  type Specs = {
    gpu : Text;
    cpu : Text;
    ram : Nat;
    storage : Nat;
  };

  type Tier = { #low; #medium; #high };

  type Game = {
    name : Text;
    category : { #AAA; #AA; #A };
    low : Specs;
    medium : Specs;
    high : Specs;
  };

  let games = Map.empty<Text, Game>();

  public shared ({ caller }) func addGame(name : Text, category : { #AAA; #AA; #A }, low : Specs, medium : Specs, high : Specs) : async () {
    if (games.containsKey(name)) {
      Runtime.trap("Game already exists");
    };
    let game : Game = {
      name;
      category;
      low;
      medium;
      high;
    };
    games.add(name, game);
  };

  public query func getAllGames() : async [Game] {
    games.values().toArray().sort();
  };

  public query func searchGames(searchQuery : Text) : async [Game] {
    games.values().toArray().filter(
      func(game) {
        game.name.contains(#text searchQuery);
      }
    ).sort();
  };

  public query func checkCompatibility(ram : Nat, storage : Nat) : async [(Game, ?Tier)] {
    games.values().toArray().map(
      func(game) {
        let tier = if (ram >= game.high.ram and storage >= game.high.storage) {
          ?#high;
        } else if (ram >= game.medium.ram and storage >= game.medium.storage) {
          ?#medium;
        } else if (ram >= game.low.ram and storage >= game.low.storage) {
          ?#low;
        } else {
          null;
        };
        (game, tier);
      }
    );
  };
};
