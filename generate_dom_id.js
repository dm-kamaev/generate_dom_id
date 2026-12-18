'use strict';

// GENERATE ID FOR DOM elements

module.exports = class GenerateDomId {

  /**
   * constructor
   * @param {String} baseId: 'main'
   */
  constructor(baseId) {
    this._id = baseId;
    this._number = 1;
    this._last = null;
  }

  /**
   * inc: increment id and get
   * @return {String} main_1
   */
  inc() {
    var id = this._id+'_'+this._number;
    this._number++;
    this._last = id;
    return id;
  }

  /**
   * toString:
   * @return {String} for usefule use: 'id='+gen_id+' style=....'
   */
  toString() {
    return this.inc();
  }

  /**
   * getSub:
   * @return {GenerateDomId}: create sub id with base as current id
   */
  getSub() {
    if (this._last === null) {
      throw new Error('getSub() requires a generated id, call inc() first');
    }
    return new GenerateDomId(this._last);
  }
};